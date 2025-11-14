<script setup lang="ts">
import { onMounted, onBeforeUnmount, computed } from "vue";
import { useRoute } from "vue-router";
import { loadScript, removeScript } from "./loadScript";

const props = defineProps<{
  siteId: string;
  siteUrl: string;
  signature: string;
}>();

const route = useRoute();

// Extraire le slug depuis les paramètres de la route
const articleSlug = computed(() => {
  const slugParam = route.params.slug;
  
  // Si c'est un tableau, joindre les éléments
  if (Array.isArray(slugParam)) {
    return slugParam.join("/");
  }
  
  // Si c'est une string, la retourner directement
  if (typeof slugParam === "string" && slugParam) {
    return slugParam;
  }
  
  // Si undefined ou vide, retourner une string vide
  return "";
});

const scriptId = computed(() => `osmow-article-${articleSlug.value || "unknown"}`);
const scriptBaseUrl = import.meta.env.VITE_OSMOW_SCRIPT_BASE || "https://app.osmow.com";

onMounted(() => {
  // Vérifier que le slug est défini avant de charger le script
  if (!articleSlug.value) {
    console.error("ArticleEmbed: Le slug de l'article est requis. Route params:", route.params);
    return;
  }

  console.log("ArticleEmbed: Chargement avec slug:", articleSlug.value);

  loadScript(scriptId.value, `${scriptBaseUrl}/article-embed.js`, {
    sign: props.signature,
    "site-id": props.siteId,
    url: props.siteUrl,
    "article-slug": articleSlug.value,
  });
});

onBeforeUnmount(() => {
  removeScript(scriptId.value);
});
</script>

<template>
  <div id="my-article" />
</template>