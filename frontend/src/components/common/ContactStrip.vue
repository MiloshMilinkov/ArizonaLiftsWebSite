<script setup>
import { Mail, MessageCircle } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { contactLinks, emailLink } from '@/config/site'

defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  text: { type: String, required: true },
})
const { t } = useI18n()
</script>

<template>
  <section class="contact-strip">
    <div>
      <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
      <h2>{{ title }}</h2>
      <p>{{ text }}</p>
    </div>
    <div class="contact-strip__actions">
      <a
        class="button contact-strip__message"
        :href="contactLinks.instagramMessage"
        target="_blank"
        rel="noopener noreferrer"
        >{{ t('contact.instagramMessage') }}
        <MessageCircle class="ui-icon" aria-hidden="true" focusable="false"
      /></a>
      <a
        class="contact-strip__email"
        :href="emailLink(t('contact.generalSubject'), t('contact.emailBody'))"
        >{{ t('contact.email') }} <Mail class="ui-icon" aria-hidden="true" focusable="false"
      /></a>
    </div>
  </section>
</template>

<style scoped>
.contact-strip__actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  flex-shrink: 0;
}
.contact-strip__message {
  background: var(--ink);
  color: var(--on-dark);
}
.contact-strip__message:hover {
  background: var(--accent-text);
}
.contact-strip__email {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 44px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 5px;
}
@media (max-width: 700px) {
  .contact-strip__actions {
    width: 100%;
  }
}
</style>
