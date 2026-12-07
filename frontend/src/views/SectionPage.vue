<script setup>
import ProgramsView from './ProgramsView.vue'
import TransformationsView from './TransformationsView.vue'
defineProps({ section: { type: String, required: true } })
</script>

<template>
  <div :id="section" class="section-page">
    <ProgramsView v-if="section === 'programs'" standalone />
    <TransformationsView v-else standalone />
  </div>
</template>
