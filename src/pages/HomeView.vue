<script setup>
// Import the Vue.js functions
import { computed } from 'vue';
// Import the page CSS styles
import '../styles/pages/HomeView.css';
// Import the components' page
import StatCard from '../components/StatCard.vue';
// Import the launches shared logic
import useLaunches from '../composables/useLaunches.js';


// Destructure needed functions from the shared composable
const { totalLaunches, successfulLaunches, failedLaunches, isLoading } = useLaunches();

const successRate = computed(() => 
    totalLaunches.value
    ? Math.round((successfulLaunches.value / totalLaunches.value) * 100)
    : 0
);
</script>

<template>
    <div class="home">
        <section class="hero">
            <div class="hero-eyebrow">
                <span class="hero-tag">MISSION CONTROL</span>
                <div class="hud-line"></div>
            </div>
            <h1 class="hero-title">
                <span class="glow-orange">SPACE</span>X<br/>
                <span class="hero-subtitle">EXPLORER</span>
            </h1>
            <p class="hero-description">
                Real time mission data from the SpaceX API.
                Track launches, rockets, and mission statistics.
            </p>
            <div class="hero-actions">
                <RouterLink
                    to="/launches" class="btn btn-primary"
                >
                    VIEW LAUNCHES →
                </RouterLink>
                <RouterLink
                    to="/rockets" class="btn btn-secondary"
                >
                    ROCKETS
                </RouterLink>
            </div>
        </section>
        <div class="hud-line" style="margin: 0 48px;"></div>
        <section class="stats-section">
            <p class="section-label">MISSION STATISTICS</p>
            <div class="stats-grid" v-if="!isLoading">
                <StatCard
                    icon="🚀"
                    label="TOTAL LAUNCHES"
                    :value="totalLaunches"
                    accent="blue"
                />
                <StatCard
                    icon="✅"
                    label="SUCCESSFUL"
                    :value="successfulLaunches"
                    accent="orange"
                />
                <StatCard
                    icon="❌"
                    label="FAILED"
                    :value="failedLaunches"
                    accent="blue"
                />
                <StatCard
                    icon="📈"
                    label="SUCCESS RATE"
                    :value="successRate + '%'"
                    accent="orange"
                />
            </div>
            <div class="loading-grid" v-else>
                <div class="skeleton" v-for="n in 4" :key="n"></div>
            </div>
        </section>
    </div>
</template>