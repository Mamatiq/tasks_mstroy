<template>
  <div class="table-container">
    <ag-grid-vue
      class="ag-theme-alpine"
      style="width: 100%; height: 600px;"
      :columnDefs="columnDefs"
      :rowData="rowData"
      :treeData="true"
      :animateRows="true"
      :getDataPath="getDataPath"
      :autoGroupColumnDef="autoGroupColumnDef"
      :groupDefaultExpanded="-1"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { AgGridVue } from 'ag-grid-vue3';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import 'ag-grid-enterprise';

import { TreeStore } from '../core/TreeStore';
import type { TreeItem } from '../types/tree';

const items: TreeItem[] = [
  { id: 1, parent: null, label: 'Айтем 1' },
  { id: '91064cee', parent: 1, label: 'Айтем 2' },
  { id: 3, parent: 1, label: 'Айтем 3' },
  { id: 4, parent: '91064cee', label: 'Айтем 4' },
  { id: 5, parent: '91064cee', label: 'Айтем 5' },
  { id: 6, parent: '91064cee', label: 'Айтем 6' },
  { id: 7, parent: 4, label: 'Айтем 7' },
  { id: 8, parent: 4, label: 'Айтем 8' }
];

const store = new TreeStore(items);
const rowData = ref<any[]>([]);

onMounted(() => {
  rowData.value = store.getAll().map(item => {
    const parents = store.getAllParents(item.id);
    const path = parents.reverse().map(p => p.id.toString());
    const hasChildren = store.getChildren(item.id).length > 0;
    
    return {
      ...item,
      path,
      category: hasChildren ? 'Группа' : 'Элемент'
    };
  });
});

const getDataPath = (data: any) => data.path;

const autoGroupColumnDef = {
  headerName: 'Группа/Элемент',
  minWidth: 300,
  cellRendererParams: {
    suppressCount: true,
  }
};

const columnDefs = [
  { 
    headerName: '№ п/п', 
    valueGetter: 'node.rowIndex + 1',
    width: 100 
  },
  { field: 'category', headerName: 'Категория', width: 150 },
  { field: 'label', headerName: 'Наименование', flex: 1 }
];
</script>

<style scoped>
.table-container {
  padding: 20px;
}
</style>