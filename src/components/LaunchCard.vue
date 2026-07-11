<script setup>
// Import the component CSS styles
import '../styles/components/LaunchCard.css';
// Import the badge component
import StatusBadge from './StatusBadge.vue';
// Import the Launches shared logic
import useLaunches  from '../composables/useLaunches.js';

// Destructure needed functions from the shared composable
const { formatDate } = useLaunches();

defineProps({
    launch: Object,
})
</script>

<template>
    <RouterLink :to="`/launches/${launch.id}`" class="launch-card">
        <div class="launch-card-header">
            <span class="launch-number">
                #{{ String(launch.flight_number).padStart(3, '0') }}
            </span>
            <StatusBadge :success="launch.success" />
        </div>
        <div class="launch-patch">
            <img 
                v-if="launch.links?.patch?.small"
                :src="launch.links.patch.small"
                :alt="launch.name"
            />
            <div v-else class="launch-patch-placeholder">🚀</div>
        </div>
        <h3 class="launch-name">{{ launch.name }}</h3>
        <div class="launch-meta">
            <span class="meta-item">
                <span class="meta-label">DATE</span>
                <span class="meta-value">
                    {{ formatDate(launch.date_utc) }}
                </span>
            </span>
            <span class="meta-item" v-if="launch.rocket">
                <span class="meta-label">ROCKET</span>
                <span class="meta-value">{{ launch.rocket }}</span>
            </span>
        </div>
        <div class="launch-card-footer">
            <span class="view-detail">VIEW MISSION →</span>
        </div>
    </RouterLink>
</template>