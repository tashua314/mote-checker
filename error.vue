<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <main class="pa-6">
    <h1>
      {{ error.statusCode === 404 ? '404 Not Found' : 'An error occurred' }}
    </h1>
    <a href="/">Home page</a>
  </main>
</template>
