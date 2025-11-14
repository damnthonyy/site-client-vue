<script setup lang="ts">
import { onMounted, onBeforeUnmount } from "vue";
import { loadScript, removeScript } from "./loadScript";

const props = defineProps<{
  siteId: string;
  siteUrl: string;
  signature: string;
  embedGridOnly?: boolean;
}>();

const scriptId = "osmow-blog-script";
const scriptBaseUrl = import.meta.env.VITE_OSMOW_SCRIPT_BASE || "http://localhost:3001"; // https://app.osmow.com is the value in production

onMounted(() => {
  loadScript(scriptId, `${scriptBaseUrl}/blog-embed.js`, {
    sign: props.signature,
    "site-id": props.siteId,
    url: props.siteUrl,
    embed: props.embedGridOnly ? "true" : "false",
  });
});

onBeforeUnmount(() => {
  removeScript(scriptId);
});
</script>

<template>
  <div id="my-blog" />
</template>