<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import { onContentUpdated, useData } from "vitepress";

const { lang } = useData();

onContentUpdated(() => {
  const title = lang.value.startsWith("zh") ? "复制代码" : "Copy Code";
  document.querySelectorAll<HTMLButtonElement>("button.copy").forEach((button) => {
    button.title = title;
  });
});
</script>

<template>
  <DefaultTheme.Layout />
</template>
