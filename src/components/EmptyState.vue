<script setup lang="ts">
defineProps<{ text: string }>();
</script>

<template>
  <div class="empty-state">
    <div class="empty-mark">JM</div>
    <p>{{ text }}</p>
  </div>
</template>
