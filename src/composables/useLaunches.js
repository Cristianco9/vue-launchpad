import { ref, computed, onMounted } from "vue";
import launchesList from "../data/launches.js";

const launches      = ref([]);
const isLoading     = ref(false);
const error         = ref(null);
const fetched       = ref(false);
const searchQuery   = ref('');
const filterSuccess = ref('all');
const sortOrder     = ref('desc');

export default function useLaunches() {

    async function fetchLaunches() {
        if (fetched.value) return;
        isLoading.value = true;
        error.value = null;

        try {
            await new Promise(r => setTimeout(r, 800));
            launches.value = launchesList;
            fetched.value = true;
        } catch (err) {
            error.value = err.message;
        } finally {
            isLoading.value = false;
        }
    }

    async function fetchLaunchById(id) {
        const isLoadingOne  = ref(true);
        const errorOne      = ref(null);
        const launch        = ref(null);

        try {
            await new Promise(r => setTimeout(r, 400));
            launch.value = launchesList.find(l => l.id === id) ?? null;
            if (!launch.value) throw new Error('Launch not found');
        } catch (err) {
            errorOne.value = err.message;
        } finally {
            isLoadingOne.value = false;
        }

        return { launch, isLoading: isLoadingOne, error: errorOne };
    }

    const filterLaunches = computed(() => {
        let result = [...launches.value];

        if (searchQuery.value.trim()) {
            const query = searchQuery.value.toLowerCase();
            result = result.filter(l => l.name.toLowerCase().includes(query));
        }

        if (filterSuccess.value !== 'all') {
            const success = filterSuccess.value === 'true';
            result = result.filter(l => l.success === success);
        }

        result.sort((a, b) => {
            const diff = new Date(a.date_utc) - new Date(b.date_utc);
            return sortOrder.value === 'desc' ? -diff : diff;
        });

        return result;
    });

    const totalLaunches      = computed(() => launches.value.length);
    const successfulLaunches = computed(() => launches.value.filter(l => l.success).length);
    const failedLaunches     = computed(() => launches.value.filter(l => l.success === false).length);

    function formatDate(dateStr) {
        if (!dateStr) return 'TBD';
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric'
        });
    }

    onMounted(fetchLaunches);

    return {
        launches, filterLaunches, isLoading, error, searchQuery, filterSuccess,
        sortOrder, totalLaunches, successfulLaunches, failedLaunches,
        fetchLaunches, fetchLaunchById, formatDate,
    };
}