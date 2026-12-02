<script setup>
defineProps({
  locations: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['save', 'select', 'remove'])
</script>

<template>
  <section class="rounded-lg border p-6 mt-4">
    <h2 class="text-2xl font-bold mb-4">
      Saved Locations
    </h2>

    <button
      type="button"
      @click="emit('save')"
      class="bg-blue-600 text-white rounded-lg px-4 py-2"
    >
      Save Current Location
    </button>

    <p v-if="locations.length === 0" class="mt-4">
      No saved locations yet.
    </p>

    <ul v-else class="mt-4">
      <li
        v-for="location in locations"
        :key="location.id"
        class="flex items-center justify-between gap-4 border-b py-3"
      >
        <button
          type="button"
          @click="emit('select', location.query)"
          class="text-blue-600 underline text-left"
        >
          {{ location.name }}
        </button>

        <button
          type="button"
          @click="emit('remove', location.id)"
          :aria-label="'Remove ' + location.name"
          class="text-red-600"
        >
          Remove
        </button>
      </li>
    </ul>
  </section>
</template>