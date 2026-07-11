<script setup>
import '../styles/components/StatusBadge.css';
defineProps({
    success: { type: Boolean, default: null },
});
</script>

<template>
    <span class="badge" :class="{
        'badge--success': success === true,
        'badge--failed': success === false,
        'badge--unknown': success === null,
    }">
        <span class="badge-dot"></span>
        <span class="badge-text">
            {{
                success === true
                    ? 'SUCCESS'
                    : success === false
                        ? 'FAILED'
                        : 'UNKNOWN'
            }}
        </span>
    </span>
</template>