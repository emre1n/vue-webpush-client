<script setup>
  import { ref, watch, onMounted } from 'vue';
  import Button from 'primevue/button';
  import Card from 'primevue/card';
  import InputText from 'primevue/inputtext';
  import {
    DEFAULT_VAPID_PUBLIC_KEY,
    VAPID_STORAGE_KEY,
  } from '../constants/vapid.js';

  const props = defineProps({
    defaultKey: {
      type: String,
      default: DEFAULT_VAPID_PUBLIC_KEY,
    },
  });

  const emit = defineEmits(['vapid-key-updated']);

  // LocalStorage key
  const STORAGE_KEY = VAPID_STORAGE_KEY;

  // Internal state
  const inputKey = ref('');
  const currentKey = ref(props.defaultKey);

  // Initialize component on mount
  onMounted(() => {
    // Try to load from localStorage first
    const storedKey = localStorage.getItem(STORAGE_KEY);

    if (storedKey) {
      currentKey.value = storedKey;
    } else {
      // If no stored key, save the default key to localStorage
      localStorage.setItem(STORAGE_KEY, props.defaultKey);
      currentKey.value = props.defaultKey;
    }

    // Initialize input with current key
    inputKey.value = currentKey.value;
  });

  // Watch for changes to emit the current key and save to localStorage
  watch(
    currentKey,
    newKey => {
      localStorage.setItem(STORAGE_KEY, newKey);
      emit('vapid-key-updated', newKey);
    },
    { immediate: false }
  );

  function updateKey() {
    if (inputKey.value.trim()) {
      currentKey.value = inputKey.value.trim();
    }
  }

  function resetToDefault() {
    currentKey.value = props.defaultKey;
    inputKey.value = props.defaultKey;
  }
</script>

<template>
  <Card class="vapid-card">
    <template #title>VAPID Public Key Configuration</template>
    <template #content>
      <div class="vapid-content">
        <div class="input-section">
          <label for="vapid-input" class="input-label">VAPID Public Key:</label>
          <InputText
            id="vapid-input"
            v-model="inputKey"
            placeholder="Enter VAPID public key..."
            class="vapid-input"
          />
        </div>

        <div class="button-section">
          <Button
            label="Update"
            icon="pi pi-check"
            @click="updateKey"
            :disabled="!inputKey.trim() || inputKey.trim() === currentKey"
            class="update-btn"
          />

          <Button
            label="Default Key"
            icon="pi pi-refresh"
            severity="secondary"
            @click="resetToDefault"
            :disabled="currentKey === props.defaultKey"
            class="default-btn"
          />
        </div>

        <div class="current-key-display">
          <small class="current-key-label">Current Key:</small>
          <div class="current-key-value">{{ currentKey }}</div>
        </div>
      </div>
    </template>
  </Card>
</template>

<style scoped>
  .vapid-card {
    width: 100%;
  }

  .vapid-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .input-section {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .input-label {
    font-weight: 600;
    color: var(--text-color);
  }

  .vapid-input {
    width: 100%;
  }

  .button-section {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .update-btn,
  .default-btn {
    flex: 1;
    min-width: 120px;
  }

  .current-key-display {
    padding: 0.75rem;
    background-color: var(--surface-100);
    border-radius: 6px;
    border: 1px solid var(--surface-200);
  }

  .current-key-label {
    display: block;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: var(--text-color-secondary);
  }

  .current-key-value {
    font-family: monospace;
    font-size: 0.875rem;
    word-break: break-all;
    color: var(--text-color);
    background-color: var(--surface-0);
    padding: 0.5rem;
    border-radius: 4px;
    border: 1px solid var(--surface-300);
  }

  @media (max-width: 640px) {
    .button-section {
      flex-direction: column;
    }

    .update-btn,
    .default-btn {
      width: 100%;
    }
  }
</style>
