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
  <section class="bg-white rounded-2xl border border-blush shadow-sm p-6 mt-4">
    <h2 class="text-2xl font-bold text-ink mb-4">
      Saved Locations
    </h2>

    <button
      type="button"
      @click="emit('save')"
      class="bg-dusky-blue text-white font-medium rounded-xl px-4 py-3 hover:bg-ink"
    >
      + Save Current Location
    </button>

    <p v-if="locations.length === 0" class="mt-4 text-dusky-blue">
      No saved locations yet.
    </p>

    <ul v-else class="mt-4 space-y-2">
      <li
        v-for="location in locations"
        :key="location.id"
        class="flex items-center justify-between gap-4 bg-cream rounded-xl p-3"
      >
        <button
          type="button"
          @click="emit('select', location.query)"
          class="text-dusky-blue font-medium text-left underline hover:text-ink"
        >
          {{ location.name }}
        </button>

        <button
          type="button"
          @click="emit('remove', location.id)"
          :aria-label="'Remove ' + location.name"
          class="text-ink bg-blush rounded-lg px-3 py-2 hover:bg-peach"
        >
          Remove
        </button>
      </li>
    </ul>
  </section>
</template>