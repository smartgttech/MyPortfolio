<script setup lang="ts">
useSeoMeta({ robots: 'noindex, nofollow' })
useHead({ title: 'Administration — Portfolio', meta: [{ name: 'robots', content: 'noindex' }] })
type Bi = { fr: string; en: string }
type Entry = {
  id: string; name: string; category: string; role: string; url: string; github: string; video: string; status: string
  fr: string; en: string; stack: string; ffr: string; fen: string; images: string[]; add: string; compact: boolean
  context: Bi; challenge: Bi; approach: Bi; statusNote: Bi
}
const blankBi = (): Bi => ({ fr: '', en: '' })
const authed = ref(false), password = ref(''), projects = ref<Entry[]>([]), message = ref(''), busy = ref(false)
const activeIndex = ref(0)
const toEntry = (p: any): Entry => ({
  id: p.id || '', name: p.name || '', category: p.category || '', role: p.role || '', url: p.url || '', github: p.github || '', video: p.video || '', status: p.status || 'development',
  fr: p.fr || '', en: p.en || '', stack: (p.stack || []).join(', '), ffr: (p.features?.fr || []).join('\n'), fen: (p.features?.en || []).join('\n'),
  images: [...(p.images || [])], add: '', compact: !!p.compact,
  context: { ...blankBi(), ...(p.context || {}) }, challenge: { ...blankBi(), ...(p.challenge || {}) }, approach: { ...blankBi(), ...(p.approach || {}) }, statusNote: { ...blankBi(), ...(p.statusNote || {}) }
})
const fromEntry = (e: Entry) => ({
  id: e.id.trim(), name: e.name.trim(), category: e.category.trim(), role: e.role.trim(), url: e.url.trim(), github: e.github.trim(), video: e.video.trim(), status: e.status,
  fr: e.fr, en: e.en, stack: e.stack.split(',').map(v => v.trim()).filter(Boolean),
  features: { fr: e.ffr.split('\n').map(v => v.trim()).filter(Boolean), en: e.fen.split('\n').map(v => v.trim()).filter(Boolean) },
  images: e.images, compact: e.compact, context: e.context, challenge: e.challenge, approach: e.approach, statusNote: e.statusNote
})
const load = async () => { projects.value = (await $fetch<any[]>('/api/projects')).map(toEntry); authed.value = true; activeIndex.value = 0 }
onMounted(async () => { try { await $fetch('/api/admin/me'); await load() } catch {} })
const login = async () => { message.value = ''; try { await $fetch('/api/admin/login', { method: 'POST', body: { password: password.value } }); password.value = ''; await load() } catch { message.value = 'Mot de passe incorrect.' } }
const save = async () => {
  busy.value = true; message.value = ''
  try { projects.value = (await $fetch<any[]>('/api/admin/projects', { method: 'PUT', body: projects.value.map(fromEntry) })).map(toEntry); message.value = 'Modifications enregistrées. Le contenu public sera actualisé après invalidation du cache.' }
  catch (error: any) { message.value = error?.statusMessage || 'Échec de l’enregistrement.'; if (error?.statusCode === 401) authed.value = false }
  finally { busy.value = false }
}
const add = () => { const item = toEntry({ id: `project-${Date.now().toString(36)}`, name: 'Nouveau projet', status: 'development' }); projects.value.unshift(item); activeIndex.value = 0 }
const reset = async () => { if (confirm('Recharger la liste initiale ? Les modifications non enregistrées seront perdues.')) { projects.value = (await $fetch<any[]>('/api/projects?seed=1')).map(toEntry); activeIndex.value = 0 } }
const remove = (index: number) => { if (confirm(`Supprimer « ${projects.value[index]?.name} » ?`)) { projects.value.splice(index, 1); if (activeIndex.value === index) activeIndex.value = Math.min(index, Math.max(0, projects.value.length - 1)); else if (activeIndex.value > index) activeIndex.value-- } }
const move = (index: number, delta: number) => { const next = index + delta; if (next < 0 || next >= projects.value.length) return; const [entry] = projects.value.splice(index, 1); if (entry) projects.value.splice(next, 0, entry); if (activeIndex.value === index) activeIndex.value = next; else if (activeIndex.value === next) activeIndex.value = index }
const addImageUrl = (entry: Entry) => { const url = entry.add.trim(); if (/^https:\/\//.test(url) || url.startsWith('/')) { entry.images.push(url); entry.add = '' } }
const upload = async (entry: Entry, event: Event) => {
  const input = event.target as HTMLInputElement, file = input.files?.[0]; if (!file) return
  try { const bitmap = await createImageBitmap(file), scale = Math.min(1, 1440 / bitmap.width), canvas = document.createElement('canvas'); canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale); canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height); const data = canvas.toDataURL('image/webp', .84); const result = await $fetch<{ url: string }>('/api/admin/upload', { method: 'POST', body: { data } }); entry.images.push(result.url); message.value = 'Visuel ajouté.' }
  catch (error: any) { message.value = error?.statusMessage || 'Échec du téléversement.' }
  finally { input.value = '' }
}
</script>
<template>
  <main class="admin-shell">
    <header class="admin-topbar"><NuxtLink to="/" class="admin-brand">AEJ<span>®</span><small>PORTFOLIO CONTROL</small></NuxtLink><div class="admin-top-actions"><span class="admin-live"><i/> CONTENT SYSTEM</span><NuxtLink to="/" class="admin-view-site">Voir le site ↗</NuxtLink></div></header>
    <section v-if="!authed" class="admin-login-wrap"><div class="admin-login-art"><span>PRIVATE WORKSPACE</span><strong>Le contrôle<br>de votre présence<br><em>numérique.</em></strong><small>AKIM EKAME EMILE JULIEN · ADMINISTRATION</small></div><form class="admin-login" @submit.prevent="login"><div class="admin-kicker">AUTHENTIFICATION / 01</div><h1>Accès administrateur</h1><p>Connectez-vous pour gérer les projets, leurs contenus et leurs visuels.</p><label>Mot de passe<input v-model="password" type="password" autocomplete="current-password" required placeholder="Votre mot de passe"></label><button class="admin-primary" type="submit">Ouvrir la session <span>↗</span></button><p class="admin-message" role="status">{{ message }}</p></form></section>
    <template v-else>
      <section class="admin-heading"><div><div class="admin-kicker">ESPACE PRIVÉ / GESTION DU CONTENU</div><h1>Content <em>studio.</em></h1><p>Structurez les études de cas qui alimentent votre portfolio public.</p></div><div class="admin-heading-meta"><strong>{{ String(projects.length).padStart(2, '0') }}</strong><span>PROJETS<br>RÉFÉRENCÉS</span></div></section>
      <div class="admin-workspace">
        <aside class="admin-sidebar"><div class="admin-sidebar-head"><span>COLLECTION</span><button @click="add">＋ Nouveau</button></div><button v-for="(entry, index) in projects" :key="entry.id" class="admin-project-nav" :class="{ selected: activeIndex === index }" @click="activeIndex = index"><small>{{ String(index + 1).padStart(2, '0') }} / {{ entry.status.toUpperCase() }}</small><strong>{{ entry.name || 'Projet sans nom' }}</strong><span>{{ entry.category || 'Catégorie à définir' }}</span></button><p class="admin-sidebar-note">Les changements ne sont publiés qu’après enregistrement.</p></aside>
        <section class="admin-editor">
          <template v-if="projects[activeIndex]" v-for="entry in [projects[activeIndex]]" :key="entry.id">
            <div class="admin-editor-head"><div><div class="admin-kicker">ÉDITION / {{ entry.id }}</div><h2>{{ entry.name || 'Nouveau projet' }}</h2></div><div class="admin-order"><button :disabled="projects.indexOf(entry) === 0" @click="move(projects.indexOf(entry), -1)">↑</button><button :disabled="projects.indexOf(entry) === projects.length - 1" @click="move(projects.indexOf(entry), 1)">↓</button><button class="admin-delete" @click="remove(projects.indexOf(entry))">Supprimer</button></div></div>
            <div class="admin-section"><div class="admin-section-title"><span>01</span><div><h3>Identité & publication</h3><p>Informations de référence et visibilité du projet.</p></div></div><div class="admin-fields two"><label>Nom du projet<input v-model="entry.name"></label><label>Identifiant URL<input v-model="entry.id"></label><label>Catégorie<input v-model="entry.category" placeholder="SaaS, ERP, expérimentation…"></label><label>Rôle / contribution<input v-model="entry.role"></label><label>URL publique<input v-model="entry.url" placeholder="https://…"></label><label>Dépôt GitHub<input v-model="entry.github" placeholder="https://github.com/…"></label><label>Vidéo de démonstration<input v-model="entry.video" placeholder="/video/demo.mp4 ou https://…"></label><label>État du projet<select v-model="entry.status"><option value="live">En ligne</option><option value="wip">En ligne · développement en cours</option><option value="development">En développement</option><option value="experiment">Expérimentation</option></select></label></div><label class="admin-check"><input v-model="entry.compact" type="checkbox"> Afficher comme projet secondaire</label></div>
            <div class="admin-section"><div class="admin-section-title"><span>02</span><div><h3>Présentation</h3><p>Texte de synthèse affiché sur les cartes et la page projet.</p></div></div><div class="admin-fields two"><label>Description · Français<textarea v-model="entry.fr" rows="4"/></label><label>Description · English<textarea v-model="entry.en" rows="4"/></label><label>Technologies<input v-model="entry.stack" placeholder="Nuxt, Vue, TypeScript…"></label><label>Fonctionnalités · Français<textarea v-model="entry.ffr" rows="5" placeholder="Une fonctionnalité par ligne"/></label><label>Features · English<textarea v-model="entry.fen" rows="5" placeholder="One feature per line"/></label></div></div>
            <div class="admin-section"><div class="admin-section-title"><span>03</span><div><h3>Étude de cas</h3><p>Le contexte, l’enjeu, l’approche et le statut éditorial détaillés.</p></div></div><div class="admin-fields two"><label>Contexte · Français<textarea v-model="entry.context.fr" rows="4"/></label><label>Context · English<textarea v-model="entry.context.en" rows="4"/></label><label>Enjeu · Français<textarea v-model="entry.challenge.fr" rows="4"/></label><label>Challenge · English<textarea v-model="entry.challenge.en" rows="4"/></label><label>Approche · Français<textarea v-model="entry.approach.fr" rows="4"/></label><label>Approach · English<textarea v-model="entry.approach.en" rows="4"/></label><label>État du projet · Français<textarea v-model="entry.statusNote.fr" rows="3"/></label><label>Project status · English<textarea v-model="entry.statusNote.en" rows="3"/></label></div></div>
            <div class="admin-section"><div class="admin-section-title"><span>04</span><div><h3>Galerie visuelle</h3><p>La première image est utilisée comme visuel principal.</p></div></div><div class="admin-gallery"><div v-for="(src, imageIndex) in entry.images" :key="src + imageIndex" class="admin-image"><img :src="src" :alt="`Visuel ${imageIndex + 1}`"><span>{{ String(imageIndex + 1).padStart(2, '0') }}</span><button type="button" @click="entry.images.splice(imageIndex, 1)">×</button></div><div v-if="!entry.images.length" class="admin-empty-image">Aucun visuel associé à ce projet.</div></div><div class="admin-image-add"><input v-model="entry.add" placeholder="URL d’image ou chemin /img/…" @keyup.enter="addImageUrl(entry)"><button class="admin-secondary" type="button" @click="addImageUrl(entry)">Ajouter une URL</button><label class="admin-upload">Importer un fichier<input type="file" accept="image/*" @change="upload(entry, $event)"></label></div></div>
          </template>
          <div v-else class="admin-empty-state"><span>—</span><h2>Aucun projet sélectionné</h2><p>Ajoutez un projet ou sélectionnez un élément dans la collection.</p></div>
          <div class="admin-savebar"><span class="admin-message" role="status">{{ message }}</span><button class="admin-primary" :disabled="busy" @click="save">{{ busy ? 'Enregistrement…' : 'Enregistrer les modifications' }} <span>↗</span></button></div>
        </section>
      </div>
    </template>
    <footer class="admin-footer"><span>AEJ® — PRIVATE CONTENT SYSTEM</span><span>DESIGNED TO BUILD · 2026</span></footer>
  </main>
</template>
