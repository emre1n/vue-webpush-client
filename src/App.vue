<script setup>
  import { ref, onMounted } from 'vue';
  import NotificationButton from './components/NotificationButton.vue';
  import NotificationMessage from './components/NotificationMessage.vue';
  import SubscriptionData from './components/SubscriptionData.vue';
  import VapidKeyManager from './components/VapidKeyManager.vue';
  import {
    DEFAULT_VAPID_PUBLIC_KEY,
    SUBSCRIPTION_STORAGE_KEY,
  } from './constants/vapid.js';
  import {
    isNotificationSupported,
    subscribeToNotifications,
    unsubscribeFromNotifications,
  } from './utils/notifications.js';

  const vapidPublicKey = ref(DEFAULT_VAPID_PUBLIC_KEY);

  const isSubscribed = ref(false);
  const subscriptionData = ref(null);
  const isSupported = ref(false);
  const errorMessage = ref('');

  onMounted(() => {
    isSupported.value = isNotificationSupported();
    if (!isSupported.value) {
      errorMessage.value = 'Push messaging is not supported in this browser';
      return;
    }

    try {
      const storedSubscription = localStorage.getItem(SUBSCRIPTION_STORAGE_KEY);
      if (storedSubscription) {
        const parsedSubscription = JSON.parse(storedSubscription);
        subscriptionData.value = parsedSubscription;
        isSubscribed.value = true;
        console.log('Loaded stored subscription:', parsedSubscription);
      }
    } catch (error) {
      console.error('Error loading stored subscription:', error);
      localStorage.removeItem(SUBSCRIPTION_STORAGE_KEY);
    }
  });

  function handleVapidKeyUpdate(newKey) {
    vapidPublicKey.value = newKey;
  }

  async function subscribe() {
    try {
      errorMessage.value = '';

      const subscription = await subscribeToNotifications(vapidPublicKey.value);
      subscriptionData.value = subscription;
      isSubscribed.value = true;

      localStorage.setItem(
        SUBSCRIPTION_STORAGE_KEY,
        JSON.stringify(subscription)
      );
      console.log('Subscription saved to localStorage');
    } catch (error) {
      errorMessage.value = error.message;
    }
  }

  async function unsubscribe() {
    try {
      const success = await unsubscribeFromNotifications();
      if (success) {
        subscriptionData.value = null;
        isSubscribed.value = false;

        localStorage.removeItem(SUBSCRIPTION_STORAGE_KEY);
        console.log('Subscription removed from localStorage');
      }
    } catch (error) {
      errorMessage.value = error.message;
    }
  }
</script>

<template>
  <div class="container">
    <h1 class="title">Web Push Notifications</h1>

    <NotificationMessage
      :show="!isSupported"
      :message="errorMessage"
      severity="error"
    />

    <div v-if="isSupported" class="controls">
      <VapidKeyManager @vapid-key-updated="handleVapidKeyUpdate" />
      <NotificationButton
        :is-subscribed="isSubscribed"
        @subscribe="subscribe"
        @unsubscribe="unsubscribe"
      />

      <NotificationMessage
        :show="!!errorMessage"
        :message="errorMessage"
        severity="error"
      />

      <NotificationMessage
        :show="isSubscribed"
        message="Successfully subscribed to push notifications!"
        severity="success"
      />

      <SubscriptionData :subscription-data="subscriptionData" />
    </div>
  </div>
</template>

<style scoped>
  .container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .controls {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .title {
    text-align: center;
    font-size: 2rem;
    font-weight: 600;
    color: #333;
  }
</style>
