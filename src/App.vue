<script setup>
import ErrorModal from './components/ErrorModal.vue';
import { useErrorStore } from './store/useErrorStore';

const errorStore = useErrorStore();
</script>

<template>
  <router-view />
  <ErrorModal v-if="errorStore.isOpen" />
</template>