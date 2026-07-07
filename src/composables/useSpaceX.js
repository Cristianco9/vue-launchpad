import { ref } from "vue";

const BASE_URL = 'https://api.spacexdata.com/v4';

export default function useSpaceX() {

    async function fetchData(endpoint, options = {}) {
        const isLoading = ref(true);
        const error     = ref(null);
        const data      = ref(null);

        try {
            const response = await fetch(`${BASE_URL}${endpoint}`, {
                method: options.method || 'GET',
                headers: { 'Content-Type': 'application/json' },
                body: options.body ? JSON.stringify(options.body) : undefined,
            });

            if (! response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            data.value = await response.json();
        } catch (err) {
            error.value = err.message || 'Unknown error occurred';
        } finally {
            isLoading.value = false;
        }

        return { data, isLoading, error };
    }

    return { fetchData };
}