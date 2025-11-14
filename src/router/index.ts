// src/router/index.ts
import { createRouter, createWebHistory } from "vue-router";
import BlogEmbed from "../osmow/BlogEmbed.vue";
import ArticleEmbed from "../osmow/ArticleEmbed.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: { name: "blog" },
    },
    {
      path: "/blog",
      name: "blog",
      alias: "/blog/",
      component: BlogEmbed,
      props: () => ({
        siteId: import.meta.env.VITE_OSMOW_SITE_ID || "",
        siteUrl: import.meta.env.VITE_OSMOW_SITE_URL || "",
        signature: import.meta.env.VITE_OSMOW_SIGNATURE || "",
        embedGridOnly: true,
      }),
    },
    {
      // Route pour les articles avec slug (au moins un caractère requis)
      path: "/blog/:slug(.+)",
      name: "blog-article",
      component: ArticleEmbed,
      props: () => ({
        siteId: import.meta.env.VITE_OSMOW_SITE_ID || "",
        siteUrl: import.meta.env.VITE_OSMOW_SITE_URL || "",
        signature: import.meta.env.VITE_OSMOW_SIGNATURE || "",
      }),
    },
  ],
});