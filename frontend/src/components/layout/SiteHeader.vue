<script setup>
import { MessageCircle } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { localeParams } from '@/i18n/locale'
const { t, locale } = useI18n()
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SiteBrand from './SiteBrand.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { activeSection } from '@/composables/useActiveSection'
import { heroCtaVisible } from '@/composables/useHeroCta'
import { contactLinks } from '@/config/site'

const open = ref(false)
const header = ref(null)
const menuButton = ref(null)
function closeWithEscape() {
  if (!open.value) return
  open.value = false
  menuButton.value?.focus()
}
function closeOutside(event) {
  if (open.value && !header.value?.contains(event.target)) open.value = false
}
onMounted(() => document.addEventListener('pointerdown', closeOutside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', closeOutside))
const route = useRoute()
// Home tracks the section in view; the programs and transformations pages are their own section.
const current = computed(() => (route.name === 'home' ? activeSection.value : route.name))
watch(
  () => route.path,
  () => {
    open.value = false
  },
)
</script>

<template>
  <header ref="header" class="header" @keydown.esc="closeWithEscape">
    <SiteBrand />
    <button
      ref="menuButton"
      type="button"
      class="menu"
      :aria-label="open ? t('nav.close') : t('nav.menu')"
      :aria-expanded="open"
      aria-controls="navigation"
      @click="open = !open"
    >
      <span class="burger" :class="{ 'burger--open': open }" aria-hidden="true"
        ><span></span><span></span><span></span
      ></span>
    </button>
    <nav @click="open = false" id="navigation" :class="{ open }" :aria-label="t('nav.label')">
      <RouterLink
        v-for="section in ['home', 'programs', 'transformations']"
        :key="section"
        :to="{
          name: 'home',
          params: localeParams(locale),
          hash: section === 'home' ? '' : '#' + section,
        }"
        custom
        v-slot="{ href, navigate }"
      >
        <a
          :href="href"
          @click="navigate"
          :class="{ 'router-link-exact-active': current === section }"
          :aria-current="current === section ? 'location' : undefined"
          >{{ t('nav.' + section) }}</a
        >
      </RouterLink>
    </nav>
    <!-- Outside the nav, so it stays visible when the menu is collapsed; on phones it floats. -->
    <a
      class="nav-cta"
      :class="{ 'nav-cta--waiting': route.name === 'home' && heroCtaVisible }"
      :href="contactLinks.instagramMessage"
      target="_blank"
      rel="noopener noreferrer"
      ><span class="nav-cta__full">{{ t('nav.talk') }}</span
      ><span class="nav-cta__short">{{ t('nav.talkShort') }}</span>
      <MessageCircle class="ui-icon" aria-hidden="true" focusable="false"
    /></a>
    <LanguageSwitcher />
  </header>
</template>

<style scoped>
.burger {
  position: relative;
  display: block;
  width: 22px;
  height: 18px;
}
.burger > span {
  position: absolute;
  left: 0;
  width: 22px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
  transition:
    transform 180ms ease,
    opacity 180ms ease;
}
.burger > span:nth-child(1) {
  top: 0;
}
.burger > span:nth-child(2) {
  top: 8px;
}
.burger > span:nth-child(3) {
  top: 16px;
}
.burger--open > span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}
.burger--open > span:nth-child(2) {
  opacity: 0;
}
.burger--open > span:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}
@media (max-width: 1100px) {
  .header {
    position: sticky;
    top: 0;
    z-index: 15;
    width: 100%;
    background: var(--background);
    box-shadow: 0 4px 18px #4430390d;
  }
  .header .menu {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 46px;
    height: 46px;
    padding: 0;
    flex-shrink: 0;
  }
  .header > nav {
    gap: 8px;
    max-height: calc(100dvh - 140px);
    overflow-y: auto;
    border-radius: 0 0 16px 16px;
    box-shadow: 0 14px 22px #44303918;
  }
  .header > nav > a {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 14px 16px;
    border: 0;
    border-radius: 8px;
    font-size: 1rem;
  }
  .header > nav > a.router-link-exact-active {
    background: var(--rose);
    font-weight: 700;
  }
  .header > nav > a:hover {
    background: var(--sand);
  }
}
.nav-cta {
  font-size: 0.9rem;
}
@media (min-width: 1101px) {
  .nav-cta {
    margin-left: 14px;
  }
}
.nav-cta span {
  margin-left: 0;
}
.nav-cta__short {
  display: none;
}
@media (max-width: 700px) {
  .nav-cta__full {
    display: none;
  }
  .nav-cta__short {
    display: inline;
  }
  .nav-cta {
    position: fixed;
    right: 16px;
    bottom: 16px;
    z-index: 5;
    gap: 10px;
    min-height: 52px;
    padding: 12px 20px;
    border-radius: 999px;
    background: var(--accent);
    color: var(--ink);
    font-size: 0.95rem;
    font-weight: 700;
    box-shadow: 0 6px 20px #44303940;
    transition:
      opacity 180ms ease,
      visibility 180ms;
  }
  .nav-cta--waiting {
    opacity: 0;
    visibility: hidden;
  }
  .nav-cta:hover {
    background: var(--accent-hover);
  }
}
</style>
