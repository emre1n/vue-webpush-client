<script setup>
  import Card from 'primevue/card';
  import Textarea from 'primevue/textarea';

  const props = defineProps({
    subscriptionData: {
      type: Object,
      default: null,
    },
  });
</script>

<template>
  <Card v-if="subscriptionData" class="subscription-card">
    <template #title> Subscription Data (Ready for Backend) </template>
    <template #content>
      <Textarea
        :value="JSON.stringify(subscriptionData, null, 2)"
        readonly
        class="text-area"
      />
    </template>
  </Card>
</template>

<style scoped>
  .subscription-card {
    width: 100%;
  }

  .text-area {
    width: 100%;
    height: 300px;
    font-family: monospace;
    font-size: 16px;
    resize: vertical;
  }
</style>
