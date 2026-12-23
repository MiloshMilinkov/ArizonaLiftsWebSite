<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { Pause, Play } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { heroSizes, heroSlides, slideIntervalMs } from '@/config/heroSlides'

const { t, te } = useI18n()
const failed = ref([])
const slides = computed(() => heroSlides.filter((slide) => !failed.value.includes(slide.id)))
const index = ref(0)
const paused = ref(false)
const hovered = ref(false)
const hidden = ref(false)
const activeSlide = computed(() => slides.value[index.value])
// Only the first slide loads with the page; each later one loads while the slide before it shows.
const loadUpTo = ref(0)
function unlock(slideIndex) {
  loadUpTo.value = Math.max(loadUpTo.value, slideIndex)
}
watch(index, (current) => unlock(current + 1))
let timer
let motionPreference

function stop() {
  clearInterval(timer)
  timer = undefined
}
function restart() {
  stop()
  if (slides.value.length > 1 && !paused.value && !hovered.value && !hidden.value) {
    timer = setInterval(() => {
      index.value = (index.value + 1) % slides.value.length
    }, slideIntervalMs)
  }
}
// Only a real mouse hover pauses. A tap also fires enter, and would then block the play button.
function hover(event) {
  if (event.pointerType === 'mouse') hovered.value = event.type === 'pointerenter'
}
function removeFailed(id) {
  failed.value = [...failed.value, id]
  index.value = 0
}
function visibilityChanged() {
  hidden.value = document.hidden
}
function motionChanged() {
  if (motionPreference.matches) paused.value = true
}
watch([paused, hovered, hidden, () => slides.value.length], restart)
onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  paused.value = motionPreference.matches
  hidden.value = document.hidden
  motionPreference.addEventListener('change', motionChanged)
  document.addEventListener('visibilitychange', visibilityChanged)
  restart()
})
onBeforeUnmount(() => {
  stop()
  motionPreference?.removeEventListener('change', motionChanged)
  document.removeEventListener('visibilitychange', visibilityChanged)
})
</script>

<template>
  <figure
    class="hero-image hero-slideshow"
    :aria-label="t('hero.slideshow')"
    @pointerenter="hover"
    @pointerleave="hover"
  >
    <template v-for="(slide, slideIndex) in slides" :key="slide.id">
      <img
        v-if="slideIndex <= loadUpTo"
        :loading="slideIndex === 0 ? 'eager' : 'lazy'"
        :fetchpriority="slideIndex === 0 ? 'high' : 'low'"
        :sizes="slide.srcset && heroSizes"
        :srcset="slide.srcset"
        :src="slide.src"
        :alt="slideIndex === index ? t(te(slide.altKey) ? slide.altKey : 'hero.trainerPhoto') : ''"
        :aria-hidden="slideIndex !== index"
        :class="{ 'slide-active': slideIndex === index }"
        :style="{ objectPosition: slide.position }"
        @load="slideIndex === 0 && unlock(1)"
        @error="removeFailed(slide.id)"
      />
    </template>
    <p v-if="!slides.length" class="slideshow-error">{{ t('hero.imageUnavailable') }}</p>
    <div class="image-label">
      <span
        >{{ t('hero.show') }}<br /><b>{{ t('hero.yourself') }}</b></span
      >
    </div>
    <figcaption v-if="activeSlide?.captionKey">{{ t(activeSlide.captionKey) }}</figcaption>
    <button
      v-if="slides.length > 1"
      type="button"
      class="slideshow-toggle"
      :aria-label="paused ? t('hero.play') : t('hero.pause')"
      @click="paused = !paused"
    >
      <Play v-if="paused" :size="20" aria-hidden="true" focusable="false" />
      <Pause v-else :size="20" aria-hidden="true" focusable="false" />
    </button>
  </figure>
</template>

<style scoped>
.hero-slideshow img {
  opacity: 0;
  transition: opacity 300ms ease;
}
.hero-slideshow img.slide-active {
  opacity: 1;
}
.slideshow-toggle {
  position: absolute;
  right: 16px;
  bottom: 16px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid #fff8f366;
  border-radius: 50%;
  background: #302028b3;
  color: var(--on-dark);
}
.slideshow-toggle:hover {
  background: var(--ink);
}
.slideshow-toggle:focus-visible {
  outline-color: var(--accent);
  outline-offset: 2px;
}
@media (max-width: 700px) {
  .hero-slideshow {
    height: clamp(230px, 42svh - 30px, 400px);
  }
  .image-label {
    left: 20px;
    right: 20px;
    bottom: 18px;
    font-size: 2.1rem;
  }
}
</style>
