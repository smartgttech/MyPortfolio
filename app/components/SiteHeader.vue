<script setup lang="ts">
const { lang, toggle } = useLang()
const route = useRoute()
const theme = ref('dark')
onMounted(() => { try { theme.value = localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'; document.documentElement.dataset.theme = theme.value } catch {} })
const switchTheme = () => { theme.value = theme.value === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = theme.value; try { localStorage.setItem('portfolio-theme', theme.value) } catch {} }
const nav = computed(() => lang.value === 'fr' ? [{to:'/',label:'Accueil'},{to:'/projects',label:'Projets'},{to:'/expertise',label:'Expertise'},{to:'/parcours',label:'Parcours'},{to:'/a-propos',label:'À propos'},{to:'/contact',label:'Contact'}] : [{to:'/',label:'Home'},{to:'/projects',label:'Projects'},{to:'/expertise',label:'Expertise'},{to:'/parcours',label:'Experience'},{to:'/a-propos',label:'About'},{to:'/contact',label:'Contact'}])
</script>
<template>
<header class="site-header" :class="{ 'header-home': route.path === '/' }"><NuxtLink to="/" class="wordmark" aria-label="Akim Ekame Emile Julien">AEJ<span>®</span></NuxtLink><nav><NuxtLink v-for="item in nav" :key="item.to" :to="item.to" :class="{active:route.path===item.to}">{{item.label}}</NuxtLink></nav><div class="header-tools"><button @click="toggle" class="tool" :aria-label="lang==='fr'?'Switch to English':'Passer en français'">{{lang==='fr'?'EN':'FR'}}</button><button @click="switchTheme" class="tool theme-tool" aria-label="Changer le thème">{{theme==='dark'?'◐':'☼'}}</button><NuxtLink to="/contact" class="header-cta">{{lang==='fr'?'Parlons du projet':'Let’s talk'}} <span>↗</span></NuxtLink></div><details class="mobile-nav"><summary aria-label="Menu">☰</summary><div><NuxtLink v-for="item in nav" :key="item.to" :to="item.to">{{item.label}}</NuxtLink></div></details></header>
</template>
