<script setup>
import '../styles/pages/LaunchDetailView.css';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import StatusBadge from '../components/StatusBadge.vue';
import useLaunches from '../composables/useLaunches.js';

const route = useRoute();
const router = useRouter();
const { fetchLaunchById, formatDate } = useLaunches();

const launch = ref(null);
const isLoading = ref(true);
const error = ref(null);


onMounted(async () => {
    const result = await fetchLaunchById(route.params.id);
    launch.value    = result.launch.value;
    isLoading.value = result.isLoading.value;
    error.value     = result.error.value;
});
</script>

<template>
    <div class="detail">
        <button class="back-btn" @click="router.back()">← BACK</button>
        <div v-if="isLoading" class="detail-loading">
            <div class="loading-ring">
                <p>LOADING MISSION DATA...</p>
            </div>
        </div>
        <div v-else-if="error" class="error-state">
            <p>⚠ {{ error }}</p>
        </div>
        <template v-else-if="launch">
            <div class="details-hero">
                <div class="detail-patch">
                    <img
                        v-if="launch?.links?.patch?.large"
                        :src="launch.links.patch.large"
                        :alt="launch.name"
                    />
                    <div v-else class="patch-placeholder">🚀</div>
                </div>
                <div class="detail-headline">
                    <div class="detail-meta-top">
                        <span class="flight-number">
                            FLIGHT #{{ String(launch.flight_number).padStart(3, '0') }}
                        </span>
                        <StatusBadge :success="launch.success" />
                    </div>
                    <h1 class="detail-name">{{ launch.name }}</h1>
                    <p class="detail-date">{{ formatDate(launch.date_utc) }}</p>
                </div>
            </div>
            <div class="hud-line" style="margin: 0;"></div>
            <div class="detail-body">
                <section class="detail-section" v-if="launch.details">
                    <h2 class="section-title">MISSION BRIEFING</h2>
                    <p class="detail-text">{{ launch.details }}</p>
                </section>
                <section class="details-section">
                    <h2 class="section-title">TELEMETRY</h2>
                    <div class="telemetry-grid">
                        <div class="telemetry-item">
                            <span class="t-label">DATE (UTC)</span>
                            <span class="t-value">
                                {{ 
                                    launch.date_utc?.replace('T', ' ')
                                    .replace('Z', ' ') ?? 'TBD' 
                                }}
                            </span>
                        </div>
                        <div class="telemetry-item">
                            <span class="t-label">DATE PRECISION</span>
                            <span class="t-value">
                                {{ launch.date_precision?.toUpperCase() ?? 'N/A' }}
                            </span>
                        </div>
                        <div class="telemetry-item">
                            <span class="t-label">UPCOMING</span>
                            <span class="t-value">
                                {{ launch.upcoming ? 'YES' : 'NO' }}
                            </span>
                        </div>
                        <div class="telemetry-item">
                            <span class="t-label">STATIC FIRE</span>
                            <span class="t-value">
                                {{ 
                                    launch.static_fire_date_utc 
                                    ? formatDate(launch.static_fire_date_utc)
                                    : 'N/A'
                                }}
                            </span>
                        </div>
                        <div class="telemetry-item" v-if="launch.net !== undefined">
                            <span class="t-label">NET</span>
                            <span class="t-value">
                                {{ launch.net ? 'YES' : 'NO' }}
                            </span>
                        </div>
                        <div 
                            class="telemetry-item" 
                            v-if="launch.window !== null && launch.window !== undefined"
                        >
                            <span class="t-label">WINDOW (s)</span>
                            <span class="t-value">{{ launch.window }}</span>
                        </div>
                    </div>
                </section>
                <section class="detail-section" v-if="launch.links">
                    <h2 class="section-title">LINKS</h2>
                    <div class="link-grid">
                        <a 
                            v-if="launch.links.webcast"
                            :href="launch.links.webcast"
                            target="_blank"
                            class="detail-link"
                        >
                            ▶ WEBCAST
                        </a>
                        <a 
                            v-if="launch.links.wikipedia"
                            :href="launch.links.wikipedia"
                            target="_blank"
                            class="detail-link"
                        >
                            ⊕ WIKIPEDIA
                        </a>
                        <a 
                            v-if="launch.links.presskit"
                            :href="launch.links.presskit"
                            target="_blank"
                            class="detail-link"
                        >
                            ⊡ PRESS KIT
                        </a>
                    </div>
                </section>
            </div>
        </template>
    </div>
</template>