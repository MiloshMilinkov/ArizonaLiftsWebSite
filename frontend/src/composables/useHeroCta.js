import { ref } from 'vue'

// True while the home hero's own button is on screen. On phones the header's floating contact
// button waits until it has scrolled away, so the two never overlap. Starts true to match the
// prerendered page, which opens at the hero.
export const heroCtaVisible = ref(true)
