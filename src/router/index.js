import { createRouter, createWebHistory } from "vue-router";
import HomeView from '../pages/HomeView.vue';
import LaunchesView from '../pages/LaunchesView.vue';
import LaunchDetailsView from '../pages/LaunchDetailView.vue';
import RocketsView from '../pages/RocketsView.vue';

const routes = [
    { path: '/', component: HomeView },
    { path: '/launches', component: LaunchesView },
    { path: '/launches/:id', component: LaunchDetailsView },
    { path: '/rockets', component: RocketsView },
];

export default createRouter({
    history: createWebHistory(),
    routes,
})