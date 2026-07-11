// src/composables/useRockets.js
import { ref, onMounted } from "vue";
import rocketsList from "../data/rockets.js";

const rockets = ref([]);
const isLoading = ref(false);
const error = ref(null);
const fetched = ref(false);

export default function useRockets() {

    async function fetchRockets() {
        if (fetched.value) return;
        isLoading.value = true;
        error.value = null;

        try {
            await new Promise(r => setTimeout(r, 600));
            rockets.value = rocketsList;
            fetched.value = true;
        } catch (err) {
            error.value = err.message;
        } finally {
            isLoading.value = false;
        }
    }

    function formatHeight(rocket) {
        return `${rocket.height?.meters ?? '?'} m`;
    }

    function formatMass(rocket) {
        return `${(rocket.mass?.kg ?? 0).toLocaleString()} kg`;
    }

    function formatThrust(rocket) {
        return `${(rocket.engines?.thrust_sea_level?.kN ?? 0).toLocaleString()} kN`;
    }

    onMounted(fetchRockets);

    return {
        rockets, isLoading, error, fetchRockets,
        formatHeight, formatMass, formatThrust
    };
}