import { urlBase64ToUint8Array } from './urlBase64ToUint8Array.js';

// Check if push notifications are supported in the current browser
export function isNotificationSupported() {
  return 'serviceWorker' in navigator && 'PushManager' in window;
}

// Subscribe to push notifications
export async function subscribeToNotifications(vapidPublicKey) {
  try {
    // Register service worker
    const registration = await navigator.serviceWorker.register('/sw.js');
    console.log('Service Worker registered:', registration);

    // Wait for service worker to be ready
    await navigator.serviceWorker.ready;

    // Subscribe to push notifications
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
    });

    const subscriptionData = subscription.toJSON();
    console.log('Push subscription created:', subscriptionData);

    return subscriptionData;
  } catch (error) {
    console.error('Error subscribing to push notifications:', error);
    throw new Error(`Failed to subscribe: ${error.message}`);
  }
}

// Unsubscribe from push notifications
export async function unsubscribeFromNotifications() {
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration) {
      const subscription = await registration.pushManager.getSubscription();
      if (subscription) {
        await subscription.unsubscribe();
        console.log('Unsubscribed from push notifications');
        return true;
      }
    }
    return false;
  } catch (error) {
    console.error('Error unsubscribing:', error);
    throw new Error(`Failed to unsubscribe: ${error.message}`);
  }
}
