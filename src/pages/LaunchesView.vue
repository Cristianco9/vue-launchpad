<script setup>
import '../styles/pages/LaunchesView.css';
import LaunchCard from '../components/LaunchCard.vue';
import useLaunches from '../composables/useLaunches';

const {
    filterLaunches, isLoading, error, searchQuery, filterSuccess, sortOrder
} = useLaunches();
</script>

<template>
    <div class="launches">
        <div>
            <p class="section-label">MISSION ARCHIVE</p>
            <h2 class="page-title">LAUNCHES</h2>
        </div>
        <span class="result-count">
            {{ filterLaunches.length }} MISSIONS FOUND
        </span>
        <!-- Controls -->
        <div class="controls">
            <div class="search-box">
                <span class="search-icon">⌕</span>
                <input
                    v-model="searchQuery"
                    type="text"
                    placeholder="SEARCH MISSION..."
                    class="search-input"
                />
            </div>
            <div class="filter-group">
                <button
                    v-for="opt in [
                        { value: 'all',     label: 'ALL' },
                        { value: 'true',    label: 'SUCCESS' },
                        { value: 'false',   label: 'FAILED' },
                    ]"
                    :key="opt.value"
                    class="filter-btn"
                    :class="{ active: filterLaunches === opt.value }"
                    @click="filterSuccess = opt.value"
                >
                    {{ opt.label }}
                </button>
            </div>
            <div class="filter-group">
                <button
                    class="filter-btn"
                    :class="{ active: sortOrder === 'desc' }"
                    @click="sortOrder = 'desc'"
                >
                NEWEST
                </button>
                <button
                    class="filter-btn"
                    :class="{ active: sortOrder === 'asc' }"
                    @click="sortOrder = 'asc'"
                >
                OLDEST
                </button>
            </div>
        </div>
        <div v-if="isLoading" class="launches-grid">
            <div class="skeleton-card" v-for="n in 12" :key="n"></div>
        </div>
        <div v-else-if="error" class="error-state">
            <p>⚠ {{ error }}</p>
        </div>
        <div v-else-if="filterLaunches.length === 0" class="empty-state">
            <p>NO MISSIONS FOUND</p>
        </div>
        <TransitionGroup v-else name="card" tag="div" class="launches-grid">
            <LaunchCard 
                v-for="launch in filterLaunches"
                :key="launch.id"
                :launch="launch"
            />
        </TransitionGroup>
    </div>
</template>