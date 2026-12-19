<script setup lang="ts">
const { init } = useLang()
onMounted(() => {
  init()
  try { document.documentElement.dataset.theme = localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark' } catch { document.documentElement.dataset.theme = 'dark' }
})
</script>
<template><NuxtPage /></template>
