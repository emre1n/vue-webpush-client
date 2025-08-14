<script setup>
  import Message from 'primevue/message';

  const props = defineProps({
    message: {
      type: String,
      default: '',
    },
    severity: {
      type: String,
      default: 'error',
      validator: value => ['success', 'info', 'warn', 'error'].includes(value),
    },
    show: {
      type: Boolean,
      default: false,
    },
  });
</script>

<template>
  <Message v-if="show && message" :severity="severity" :closable="false">
    {{ message }}
  </Message>
</template>

<style scoped>
  /* Message component handles its own styling */
</style>
