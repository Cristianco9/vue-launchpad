<script setup>
import '../styles/components/Navbar.css';
import { useRoute } from 'vue-router';
const route = useRoute();
</script>

<template>
    <header class="navbar">
        <div class="navbar-brand">
            <span class="brand-icon">🚀</span>
            <span class="brand-name">LAUNCHPAD</span>
        </div>
        <nav class="navbar-links">
            <RouterLink
                to="/" 
                :class="{ active: route.path === '/'}"
            >
                HOME
            </RouterLink>
            <RouterLink
                to="/launches" 
                :class="{ active: route.path.startsWith('/launches') }"
            >
                LAUNCHES
            </RouterLink>
            <RouterLink
                to="/rockets" 
                :class="{ active: route.path === '/rockets'}"
            >
                ROCKETS
            </RouterLink>
        </nav>
    </header>
</template>