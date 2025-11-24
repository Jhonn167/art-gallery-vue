<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue'; 
import { useArtworkStore } from './stores/artworks';
import ArtworkCard from './components/ArtworkCard.vue'; 

const store = useArtworkStore();
const sentinel = ref<HTMLElement | null>(null);
let observer: IntersectionObserver;

onMounted(() => {
  store.fetchArtworks();   
  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      console.log("¡Llegaste al final! Cargando más...");
      store.fetchArtworks();
    }
  }, { 
    rootMargin: '100px' 
  });
  if (sentinel.value) {
    observer.observe(sentinel.value);
  }
});
onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>

<template>
  <div class="min-h-screen bg-gray-100 py-10 px-4">
    <div class="max-w-7xl mx-auto">
      <h1 class="text-3xl font-bold text-center text-gray-800 mb-10">
        Art Institute of Chicago 
      </h1>
      <div class="max-w-md mx-auto mb-8">
        <div class="relative">
          <input 
            v-model="store.searchQuery"
            type="text" 
            placeholder="Buscar por artista, título o año..." 
            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm transition-all"
          />
          <span class="absolute right-3 top-3 text-gray-400">🔍</span>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ArtworkCard 
          v-for="art in store.artworks" 
          :key="art.id" 
          :artwork="art" 
        />
      </div>

      <div ref="sentinel" class="h-24 flex justify-center items-center mt-8">
        <div v-if="store.isLoading" class="flex items-center space-x-2">
           <div class="w-4 h-4 bg-blue-600 rounded-full animate-bounce"></div>
           <div class="w-4 h-4 bg-blue-600 rounded-full animate-bounce delay-100"></div>
           <div class="w-4 h-4 bg-blue-600 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>

      <p v-if="!store.isLoading && store.artworks.length === 0" class="text-center text-gray-500">
        No hay obras para mostrar.
      </p>
    </div>
  </div>
</template>