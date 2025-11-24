import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import axios from 'axios';

export const useArtworkStore = defineStore('artworks', () => {

    const artworks = ref<any[]>([]);
    const isLoading = ref(false);
    const page = ref(1);
    const searchQuery = ref('');

    // LEER VARIABLE DE ENTORNO
    const API_URL = import.meta.env.VITE_API_BASE_URL;

    const fetchArtworks = async () => {
        if (isLoading.value) return;
        isLoading.value = true;

        try {
            // USAR VARIABLE DE ENTORNO
            const baseUrl = searchQuery.value
                ? `${API_URL}/artworks/search`
                : `${API_URL}/artworks`;

            const params = {
                page: page.value,
                limit: 12,
                q: searchQuery.value,
                fields: 'id,title,artist_display,image_id'
            };

            const response = await axios.get(baseUrl, { params });

            const newArtworks = response.data.data;
            artworks.value = [...artworks.value, ...newArtworks];
            page.value++;

        } catch (error) {
            console.error("Error:", error);
        } finally {
            isLoading.value = false;
        }
    };

    let debounceTimer: any;

    watch(searchQuery, () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            artworks.value = [];
            page.value = 1;
            fetchArtworks();
        }, 500);
    });

    return { artworks, isLoading, page, searchQuery, fetchArtworks };
});