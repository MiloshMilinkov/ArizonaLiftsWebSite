<script setup>
import { ArrowUpRight } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { socialLinks } from '@/config/site'
import { socialPosts } from '@/config/socialPosts'
import SocialPostCard from './SocialPostCard.vue'

const { t } = useI18n()
</script>

<template>
  <section id="social" class="social-feed" aria-labelledby="social-title">
    <header class="social-feed__intro">
      <span class="eyebrow"
        ><span class="dot" aria-hidden="true"></span>{{ t('social.eyebrow') }}</span
      >
      <h2 id="social-title">{{ t('social.title') }}</h2>
      <p>{{ t('social.description') }}</p>
      <div class="social-feed__follow">
        <a
          v-for="(profile, platform) in socialLinks"
          :key="platform"
          :href="profile"
          target="_blank"
          rel="noopener noreferrer"
          >{{ t('social.follow.' + platform) }}
          <ArrowUpRight class="ui-icon" aria-hidden="true" focusable="false"
        /></a>
      </div>
    </header>
    <ul class="social-feed__posts">
      <li v-for="post in socialPosts" :key="post.id">
        <SocialPostCard :post="post" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.social-feed {
  display: grid;
  grid-template-columns: minmax(260px, 1fr) minmax(0, 2.6fr);
  align-items: center;
  gap: clamp(28px, 4vw, 56px);
  max-width: 1400px;
  margin: 0 auto 64px;
  padding: clamp(40px, 6vw, 80px) 6%;
  scroll-margin-top: 120px;
}
h2 {
  font-size: clamp(2rem, 4vw, 3.4rem);
  margin: 18px 0 16px;
}
.social-feed__intro p {
  color: var(--muted);
  line-height: 1.8;
}
.social-feed__follow {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}
.social-feed__follow a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 10px;
  background: var(--ink);
  color: var(--on-dark);
  font-size: 0.85rem;
  font-weight: 600;
  transition: transform 0.18s;
}
.social-feed__follow a:hover {
  transform: translateY(-2px);
}
.social-feed__posts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.social-feed__posts li {
  min-width: 0;
}
@media (max-width: 1000px) {
  .social-feed {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 850px) {
  /* Swipeable row instead of three tall cards stacked on a phone. */
  .social-feed__posts {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding-bottom: 12px;
  }
  .social-feed__posts li {
    flex: 0 0 min(78%, 300px);
    scroll-snap-align: start;
  }
}
@media (max-width: 480px) {
  /* Both buttons fit on one row. */
  .social-feed__follow {
    flex-wrap: nowrap;
    gap: 8px;
  }
  .social-feed__follow a {
    flex: 1;
    justify-content: center;
    padding: 0 8px;
    text-align: center;
  }
}
@media (prefers-reduced-motion: reduce) {
  .social-feed__follow a {
    transition: none;
  }
}
</style>
