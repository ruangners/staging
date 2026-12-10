// Staging preferences only. Never read, migrate or clear production preferences.
export const STORAGE_PREFIX='rn-staging::';
export function scopedStorage(storage){return Object.freeze({getItem:key=>storage.getItem(STORAGE_PREFIX+key),setItem:(key,value)=>storage.setItem(STORAGE_PREFIX+key,value),removeItem:key=>storage.removeItem(STORAGE_PREFIX+key)});}
