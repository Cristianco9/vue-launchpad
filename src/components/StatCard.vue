<script setup>
import '../styles/components/StatCard.css';
defineProps({
    label: String,
    value: { String, Number },
    accent: { type: String, default: 'orange' }, // 'orange' | 'blue'
    icon: { type: String, default: '' },
});
</script>

<template>
    <div class="stat-card" :class="`stat-card--${accent}`">
        <span class="stat-icon" v-if="icon">{{ icon }}</span>
        <span class="stat-value">{{ value }}</span>
        <span class="stat-label">{{ label }}</span>
        <div class="stat-glow"></div>
    </div>
</template> 