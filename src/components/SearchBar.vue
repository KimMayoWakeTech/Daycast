<script setup>
import { ref } from 'vue'

const location = ref('')
const emit = defineEmits(['search'])

function handleSearch() {
  if (location.value.trim()) {
    emit('search', location.value.trim())
  }
}
</script>

<template>
  <form @submit.prevent="handleSearch" class="flex gap-2 my-4">
    <label for="location-search" class="sr-only">
      Search for a location
    </label>

    <input
      id="location-search"
      v-model="location"
      type="text"
      placeholder="Enter a city or ZIP code"
      class="flex-1 min-w-0 border rounded-lg p-2"
      required
    />

    <button
      type="submit"
      class="bg-blue-600 text-white rounded-lg px-4 py-2"
    >
      Search
    </button>
  </form>
</template>