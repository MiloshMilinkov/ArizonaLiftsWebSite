<script setup>
import { MessageCircle } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { localeParams, pages } from '@/i18n/locale'
const { t, locale } = useI18n()
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SiteBrand from './SiteBrand.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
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
        v-for="page in pages"
        :key="page"
        class="nav-link"
        :to="{ name: page, params: localeParams(locale) }"
        >{{ t('nav.' + page) }}</RouterLink
      >
      <!-- Phones only; wider screens keep .nav-cta in the header. -->
      <a
        class="button nav-message"
        :href="contactLinks.instagramMessage"
        target="_blank"
        rel="noopener noreferrer"
        >{{ t('contact.instagramMessage') }}
        <MessageCircle class="ui-icon" aria-hidden="true" focusable="false"
      /></a>
    </nav>
    <!-- Outside the nav, so it stays visible when the menu is collapsed; on phones it floats. -->
    <a
      class="nav-cta"
      :class="{ 'nav-cta--waiting': open || (route.name === 'home' && heroCtaVisible) }"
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
.nav-message {
  display: none;
}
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
    gap: 4px;
    padding: 12px 3% 20px;
    max-height: calc(100dvh - 100px);
    overflow-y: auto;
    border-radius: 0 0 16px 16px;
    box-shadow: 0 14px 22px #44303918;
  }
  .nav-link {
    display: flex;
    align-items: center;
    min-height: 56px;
    padding: 8px 16px;
    border: 0;
    border-radius: 10px;
    font-family: var(--font-heading);
    font-size: 1.45rem;
    line-height: 1.2;
  }
  .nav-link:hover {
    background: var(--sand);
  }
  .nav-link.router-link-exact-active {
    background: var(--rose);
    color: var(--accent-text);
  }
}
@media (max-width: 1100px) and (prefers-reduced-motion: no-preference) {
  .header > nav.open {
    animation: menu-open 160ms ease-out;
  }
}
@keyframes menu-open {
  from {
    opacity: 0;
    transform: translateY(-6px);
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
  .header > nav {
    padding-inline: 6%;
  }
  .nav-message {
    display: flex;
    margin-top: 12px;
    padding-inline: 15px;
    background: var(--ink);
    color: var(--on-dark);
  }
  .nav-message:hover {
    background: var(--accent-text);
  }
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
/* Lines the menu up with the logo and the menu button. */
@media (max-width: 480px) {
  .header > nav {
    padding-inline: 12px;
  }
}
</style>
