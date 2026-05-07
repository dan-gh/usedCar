<script setup>
import MenuComponent from '@/components/MenuComponent.vue'
import PageHeader from '@/components/PageHeader.vue'
</script>

<template>
  <div class="app-layout">
    <aside class="app-sidebar">
      <MenuComponent />
    </aside>
    <main class="app-main">
      <PageHeader />
      <div class="app-content">
        <router-view />
      </div>
    </main>
  </div>
</template>

<style>
* {
  margin:0;
  padding:0;
  box-sizing: border-box;
}

html, body {
  height:100%;
  overflow: hidden;
}

.app-layout {
  display: flex;
  height:100vh;
  width:100%;
}

.app-sidebar {
  width: var(--uc-menu-width);
  min-width: var(--uc-menu-width);
  height:100%;
  overflow: hidden;
}

.app-main {
  flex:1;
  display: flex;
  flex-direction: column;
  height:100%;
  overflow: hidden;
  background: var(--uc-bg-page);
}

.app-content {
  flex:1;
  overflow-y: auto;
  padding: 0 var(--uc-spacing-lg) var(--uc-spacing-lg);
}
</style>
