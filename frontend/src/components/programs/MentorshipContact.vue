<script setup>
import { MessageCircle, Mail } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { contactLinks, emailLink } from '@/config/site'

// describedBy is the id of the package heading, so screen readers can tell the links apart.
defineProps({
  programName: { type: String, required: true },
  describedBy: { type: String, required: true },
  featured: { type: Boolean, default: false },
})
const { t } = useI18n()
</script>

<template>
  <div class="mentorship-contact">
    <a
      class="button contact-message"
      :class="{ 'contact-message--featured': featured }"
      :href="contactLinks.instagramMessage"
      :aria-describedby="describedBy"
      target="_blank"
      rel="noopener noreferrer"
    >
      {{ t('contact.instagramMessage') }}
      <MessageCircle class="ui-icon" aria-hidden="true" focusable="false" />
    </a>
    <a
      class="contact-email"
      :href="emailLink(t('contact.emailSubject', { program: programName }), t('contact.emailBody'))"
      :aria-describedby="describedBy"
    >
      {{ t('contact.email') }}
      <Mail class="ui-icon" aria-hidden="true" focusable="false" />
    </a>
  </div>
</template>

<style scoped>
.mentorship-contact {
  display: grid;
  gap: 8px;
}
.contact-message {
  gap: 16px;
  border-color: var(--control-border);
}
.contact-message:hover {
  background: var(--rose);
}
.contact-message--featured {
  background: var(--ink);
  color: var(--on-dark);
  border-color: var(--ink);
}
.contact-message--featured:hover {
  background: var(--accent-text);
}
.contact-email {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 44px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 5px;
}
.contact-email:hover {
  color: var(--accent-text);
}
</style>
