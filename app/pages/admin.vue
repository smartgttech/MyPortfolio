<script setup lang="ts">
useHead({ title: 'Admin', meta: [{ name: 'robots', content: 'noindex' }] })
type E = { github: string; video: string; compact: boolean; id: string; name: string; url: string; status: string; fr: string; en: string; stack: string; ffr: string; fen: string; images: string[]; add: string; category?: string; role?: string; context?: any; challenge?: any; approach?: any; statusNote?: any }
const authed = ref(false), pw = ref(''), list = ref<E[]>([]), msg = ref(''), busy = ref(false)
const toE = (p: any): E => ({ id: p.id, name: p.name, category: p.category || '', role: p.role || '', context: p.context, challenge: p.challenge, approach: p.approach, statusNote: p.statusNote, url: p.url, status: p.status, fr: p.fr, en: p.en, stack: (p.stack || []).join(', '), ffr: (p.features?.fr || []).join('\n'), fen: (p.features?.en || []).join('\n'), images: [...(p.images || [])], add: '', github: p.github || '', video: p.video || '', compact: !!p.compact })
const fromE = (e: E) => ({ ...e, id: e.id, name: e.name, url: e.url.trim(), status: e.status, fr: e.fr, en: e.en, stack: e.stack.split(',').map((s) => s.trim()).filter(Boolean), features: { fr: e.ffr.split('\n').map((s) => s.trim()).filter(Boolean), en: e.fen.split('\n').map((s) => s.trim()).filter(Boolean) }, images: e.images, github: e.github.trim(), video: e.video.trim(), compact: e.compact })
const load = async () => { list.value = (await $fetch<any[]>('/api/projects')).map(toE); authed.value = true }
onMounted(async () => { try { await $fetch('/api/admin/me'); await load() } catch {} })
const login = async () => { msg.value = ''; try { await $fetch('/api/admin/login', { method: 'POST', body: { password: pw.value } }); pw.value = ''; await load() } catch { msg.value = 'Mot de passe incorrect.' } }
const save = async () => {
  busy.value = true; msg.value = ''
  try { list.value = (await $fetch<any[]>('/api/admin/projects', { method: 'PUT', body: list.value.map(fromE) })).map(toE); msg.value = 'Enregistré. Le site se met à jour en moins d\'une minute.' }
  catch (e: any) { msg.value = e?.statusMessage || 'Échec de l\'enregistrement.'; if (e?.statusCode === 401) authed.value = false }
  busy.value = false
}
const add = () => list.value.unshift(toE({ id: 'p' + Date.now().toString(36), name: 'Nouveau projet', url: '', status: 'development', fr: '', en: '', stack: [], features: {}, images: [], github: '', video: '', compact: false }))
const reset = async () => { if (confirm('Remplacer la liste affichée par les projets par défaut ? (rien n\'est enregistré avant de cliquer sur Enregistrer)')) list.value = (await $fetch<any[]>('/api/projects?seed=1')).map(toE) }
const del = (i: number) => { if (confirm('Supprimer ce projet ?')) list.value.splice(i, 1) }
const mv = (i: number, d: number) => { const j = i + d; if (j < 0 || j >= list.value.length) return; const [x] = list.value.splice(i, 1); list.value.splice(j, 0, x!) }
const addUrl = (e: E) => { if (/^https:\/\//.test(e.add.trim())) { e.images.push(e.add.trim()); e.add = '' } }
// Redimensionne côté navigateur (960 px, WebP) pour garder des images légères
const upload = async (e: E, ev: Event) => {
  const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return
  try {
    const bmp = await createImageBitmap(f), k = Math.min(1, 960 / bmp.width), c = document.createElement('canvas')
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
    const data = c.toDataURL('image/webp', .8)
    const r = await $fetch<{ url: string }>('/api/admin/upload', { method: 'POST', body: { data } }); e.images.push(r.url)
  } catch (x: any) { msg.value = x?.statusMessage || 'Échec du téléversement.' }
  ;(ev.target as HTMLInputElement).value = ''
}
</script>
<template>
  <div class="w ad">
    <h2>Administration des projets</h2>
    <form v-if="!authed" style="max-width:340px;margin-top:20px" @submit.prevent="login">
      <label>Mot de passe<input v-model="pw" type="password" autocomplete="current-password" required></label>
      <button class="btn p" type="submit">Se connecter</button><p class="msg" role="status">{{ msg }}</p>
    </form>
    <template v-else>
      <p class="sub">Les modifications sont visibles sur le site après enregistrement (cache de 60 s).</p>
      <div class="row" style="margin-bottom:18px"><button class="btn" @click="add">Ajouter un projet</button><button class="btn" @click="reset">Recharger les projets par défaut</button><NuxtLink class="btn" to="/">Voir le site</NuxtLink></div>
      <div v-for="(p, i) in list" :key="p.id" class="ap fm">
        <div class="row"><b style="margin-right:auto">{{ p.name || 'Sans nom' }}</b>
          <button class="sm" :disabled="i === 0" @click="mv(i, -1)">Monter</button><button class="sm" :disabled="i === list.length - 1" @click="mv(i, 1)">Descendre</button><button class="sm d" @click="del(i)">Supprimer</button></div>
        <label>Nom<input v-model="p.name"></label>
        <label>Catégorie<input v-model="p.category" placeholder="SaaS, ERP, expérimentation…"></label>
        <label>Lien du site déployé (https, laisser vide si pas encore en ligne)<input v-model="p.url" placeholder="https://"></label>
        <label>Lien GitHub (https, facultatif)<input v-model="p.github" placeholder="https://github.com/…"></label>
        <label>Vidéo de démo (chemin /video/….mp4 ou URL https)<input v-model="p.video"></label>
        <label style="display:flex;gap:8px;align-items:center"><input v-model="p.compact" type="checkbox" style="width:auto">Petite carte (affichée sous les projets mis en avant)</label>
        <label>Statut du projet<select v-model="p.status"><option value="live">En ligne</option><option value="wip">En ligne, développement en cours</option><option value="development">En développement</option><option value="experiment">Expérimentation</option></select></label>
        <label>Description (français)<textarea v-model="p.fr" /></label>
        <label>Description (anglais)<textarea v-model="p.en" /></label>
        <label>Technologies (séparées par des virgules)<input v-model="p.stack"></label>
        <label>Fonctionnalités en français (une par ligne)<textarea v-model="p.ffr" /></label>
        <label>Fonctionnalités en anglais (une par ligne)<textarea v-model="p.fen" /></label>
        <div><span style="font-size:14px;color:var(--mut)">Images du carrousel (la première sert d'aperçu)</span>
          <div class="imgs" style="margin:8px 0"><div v-for="(src, k) in p.images" :key="src + k"><img :src="src" alt=""><button type="button" aria-label="Retirer l'image" @click="p.images.splice(k, 1)">×</button></div></div>
          <div class="row"><input v-model="p.add" style="width:260px" placeholder="https://… (URL d'image)" @keyup.enter="addUrl(p)"><button class="sm" type="button" @click="addUrl(p)">Ajouter l'URL</button>
            <label style="display:inline-block"><input type="file" accept="image/*" style="width:230px" @change="upload(p, $event)"></label></div></div>
      </div>
      <div class="bar row"><button class="btn p" :disabled="busy" @click="save">{{ busy ? 'Enregistrement…' : 'Enregistrer' }}</button><span class="msg" role="status">{{ msg }}</span></div>
    </template>
  </div>
</template>
