<script setup>
import Navbar from './components/Navbar.vue';
import './styles/global.css';
</script>

<template>
    <div class="app-shell">
        <Navbar />
        <main>
            <RouterView />
        </main>
    </div>
</template>
