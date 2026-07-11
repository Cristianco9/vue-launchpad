import { ref, computed, onMounted } from "vue";

const BASE_URL = 'https://api.spacexdata.com/v4';

const launches  = ref([]);
const isLoading = ref(false);
const error     = ref(null);
const fetched   = ref(false);

// Reactive filters
const searchQuery   = ref('');
const filterSuccess = ref('all'); // 'all' | 'true' | 'false'
const sortOrder     = ref('desc'); // 'desc'| 'asc'

export default function useLaunches() {

    async function fetchLaunches() {
        if (fetched.value) return;
        isLoading.value = true;
        error.value = null;

        try {
            const response = await fetch(`${BASE_URL}/launches`);
            if(!response.ok) throw new Error(`HTTP ${response.status}`);
            launches.value = await response.json();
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
            const response = await fetch(`${BASE_URL}/launches/${id}`);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            launch.value = await response.json();
        } catch (err) {
            errorOne.value = err.message;
        } finally { 
            isLoadingOne.value = false;
        }

        return { 
            launch, 
            isLoading: isLoadingOne, 
            error: errorOne
        };
    }

    // Computed: apply the search + filter + order
    const filterLaunches = computed(() => {
        let result = [...launches.value];

        // Filter by name
        if (searchQuery.value.trim()) {
            const query = searchQuery.value.toLowerCase();
            result = result.filter(l => l.name.toLowerCase().include(query));
        }

        if (filterSuccess.value !== 'all') {
            const success = filterSuccess.value === 'true';
            result = result.filter(l => l.success === success);
        }

        // Order by date
        result.sort((a, b) => {
            const diff = new Date(a.date_utc) - new Date(b.date_utc);
            return sortOrder.value === 'desc' ? -diff : diff;
        });

        return result;
    });

    const totalLaunches = computed(() => launches.value.length);
    const successfulLaunches = computed(() => launches.value.filter(
        l => l.success).length
    );
    const failedLaunches = computed(() => launches.value.filter(
        l => l.success === false).length
    );

    function formatDate(dateStr) {
        if(!dateStr) return 'TBD';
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

