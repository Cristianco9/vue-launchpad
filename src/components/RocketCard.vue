<script setup>
import '../styles/components/RocketCard.css';
import useRockets from '../composables/useRockets.js';

const { formatHeight, formatMass, formatThrust } = useRockets();

defineProps({
    rocket: Object,
});
</script>

<template>
    <article class="rocket-card">
        <div class="rocket-image">
            <img
                v-if="rocket.flickr_images?.[0]"
                :src="rocket.flickr_images[0]"
                :alt="rocket.name"
            />
            <div v-else class="rocket-image-placeholder">🚀</div>
            <div class="rocket-image-overlay"></div>
        </div>
        <div class="rocket-body">
            <div class="rocket-header">
                <h3 class="rocket-name">{{ rocket.name }}</h3>
                <span 
                    class="rocket-status" 
                    :class="rocket.active ? 'active' : 'retired'"
                >
                    {{ rocket.active ? '● ACTIVE' : '○ RETIRED' }}
                </span>
            </div>

            <p class="rocket-description">
                {{ rocket.description?.slice(0, 120) }}...
            </p>
            <div class="rocket-specs">
                <div class="spec">
                    <span class="spec-label">HEIGHT</span>
                    <span class="spec-value">{{ formatHeight(rocket) }}</span>
                </div>
                <div class="spec">
                    <span class="spec-label">MASS</span>
                    <span class="spec-value">{{ formatMass(rocket) }}</span>
                </div>
                <div class="spec">
                    <span class="spec-label">THRUST</span>
                    <span class="spec-value">{{ formatThrust(rocket) }}</span>
                </div>
                <div class="spec">
                    <span class="spec-label">ENGINES</span>
                    <span class="spec-value">{{ rocket.engines?.number ?? '?' }}</span>
                </div>
                <div class="spec">
                    <span class="spec-label">STAGES</span>
                    <span class="spec-value">{{ rocket.stages ?? '?' }}</span>
                </div>
                <div class="spec">
                    <span class="spec-label">SUCCESS</span>
                    <span class="spec-value">{{ rocket.success_rate_pct ?? '?' }}%</span>
                </div>
            </div>
            <div class="rocket-cost" v-if="rocket.cost_per_launch">
                <span class="cost-label">COST PER LAUNCH</span>
                <span class="cost-value">
                    ${{ rocket.cost_per_launch.toLocaleString() }}
                </span>
            </div>
        </div>
    </article>
</template>
