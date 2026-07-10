<script setup>
import '../styles/pages/RocketsView.css';
import RocketCard from '../components/RocketCard.vue';
import useRockets from '../composables/useRockets.js';

const { rockets, isLoading, error } = useRockets();
</script>

<template>
    <div class="rockets">
        <p class="rockets-header">VEHICLE REGISTRY</p>
        <h2 class="page-title">ROCKETS</h2>
    </div>
    <div v-if="isLoading" class="rockets-grid">
        <div class="skeleton-rocket" v-for="n in 4" :key="n"></div>
    </div>
    <div v-else-if="error" class="error-state">⚠ {{ error }}</div>
    <div v-else class="rockets-grid">
        <RocketCard
            v-for="rocket in rockets"
            :key="rocket.id"
            :rocket="rocket"
        />
    </div>
</template>