<script setup>
  import Button from 'primevue/button';

  const props = defineProps({
    isSubscribed: {
      type: Boolean,
      required: true,
    },
  });

  const emit = defineEmits(['subscribe', 'unsubscribe']);

  function handleSubscribe() {
    emit('subscribe');
  }

  function handleUnsubscribe() {
    emit('unsubscribe');
  }
</script>

<template>
  <Button
    v-if="!isSubscribed"
    @click="handleSubscribe"
    label="Subscribe to Notifications"
    class="subscribe-btn"
  />

  <Button
    v-else
    @click="handleUnsubscribe"
    label="Unsubscribe"
    severity="danger"
    class="unsubscribe-btn"
  />
</template>

<style scoped>
  .subscribe-btn,
  .unsubscribe-btn {
    width: 100%;
  }
</style>
