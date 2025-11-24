<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  artwork: {
    id: number;
    title: string;
    artist_display: string;
    image_id: string;
  }
}>();

const imageUrl = computed(() => 
  props.artwork.image_id 
    ? `https://www.artic.edu/iiif/2/${props.artwork.image_id}/full/400,/0/default.jpg`
    : 'https://via.placeholder.com/400x400?text=No+Image'
);
</script>

<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">    
    <div class="h-64 overflow-hidden bg-gray-200">
      <img 
        :src="imageUrl" 
        :alt="artwork.title" 
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        loading="lazy" 
      />
    </div>

    <div class="p-4">
      <h3 class="font-bold text-lg text-gray-800 mb-1 leading-tight">
        {{ artwork.title }}
      </h3>
      <p class="text-sm text-gray-600">
        {{ artwork.artist_display || 'Artista Desconocido' }}
      </p>
    </div>
  </div>
</template>