<template>
  <main>
    <h1>MStroy TreeStore Dashboard</h1>
    <TreeGrid />
  </main>
</template>

<script setup lang="ts">
import TreeGrid from './components/TreeGrid.vue';
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f4f9;
}
main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
h1 {
  text-align: center;
  color: #333;
}
</style>