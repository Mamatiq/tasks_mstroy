import type { TreeItem, ItemId } from '../types/tree';

export class TreeStore {
  private items: TreeItem[];
  private itemsMap: Map<ItemId, TreeItem>;
  private childrenMap: Map<ItemId | 'root', TreeItem[]>;

  constructor(items: TreeItem[]) {
    this.items = items;
    this.itemsMap = new Map();
    this.childrenMap = new Map();
    
    this.initStore();
  }

  private initStore() {
    this.itemsMap.clear();
    this.childrenMap.clear();

    for (const item of this.items) {
      this.itemsMap.set(item.id, item);

      const parentKey = item.parent === null ? 'root' : item.parent;
      if (!this.childrenMap.has(parentKey)) {
        this.childrenMap.set(parentKey, []);
      }
      this.childrenMap.get(parentKey)!.push(item);
    }
  }

  getAll(): TreeItem[] {
    return this.items;
  }

  getItem(id: ItemId): TreeItem | undefined {
    return this.itemsMap.get(id);
  }

  getChildren(id: ItemId): TreeItem[] {
    return this.childrenMap.get(id) || [];
  }

  getAllChildren(id: ItemId): TreeItem[] {
    const result: TreeItem[] = [];
    const queue = this.getChildren(id).slice(); 
    
    let i = 0;
    while (i < queue.length) {
      const current = queue[i];
      result.push(current);
      const children = this.getChildren(current.id);
      for (const child of children) {
        queue.push(child);
      }
      i++;
    }
    return result;
  }

  getAllParents(id: ItemId): TreeItem[] {
    const result: TreeItem[] = [];
    let current = this.getItem(id);

    while (current) {
      result.push(current);
      if (current.parent === null) break;
      current = this.getItem(current.parent);
    }
    return result;
  }
}