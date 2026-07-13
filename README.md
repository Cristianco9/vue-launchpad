# Launchpad — SpaceX Explorer

A futuristic **Mission Control** interface built with **Vue 3 + Vite**, inspired
by real aerospace dashboards. Originally designed to consume the SpaceX REST 
API v4, the project uses a curated local dataset of real SpaceX missions to
guarantee availability and demonstrate the full composable architecture pattern.

---

## Features

- Home dashboard with global mission statistics and animated hero section
- Full launch archive with real-time search, success/failure filters, and date sorting
- Individual mission detail page with telemetry data, patch image, and external links
- Rocket registry with technical specifications, images, and cost per launch
- Skeleton loaders simulating real async data fetching
- Animated card grid with Vue `<TransitionGroup>`
- Star field background with nebula gradients via pure CSS
- Fully responsive across desktop, tablet, and mobile
- Respects `prefers-reduced-motion` for accessibility

---

## Vue 3 Concepts Practiced

| Concept | Where |
|---|---|
| Composables & shared singleton state | `useLaunches.js`, `useRockets.js` |
| `async/await` inside composables | `fetchLaunches()`, `fetchLaunchById()`, `fetchRockets()` |
| `isLoading` / `error` / `data` pattern | All composables |
| Module-level singleton pattern | `useLaunches.js`, `useRockets.js` |
| `ref()` and `computed()` | All composables and pages |
| `onMounted` lifecycle hook | All composables, `LaunchDetailView.vue` |
| Vue Router + dynamic routes `/:id` | `router/index.js`, `LaunchDetailView.vue` |
| `useRoute` and `useRouter` | `LaunchDetailView.vue` |
| `v-model` for real-time search | `LaunchesView.vue` |
| `<TransitionGroup>` animations | `LaunchesView.vue` |
| Props & component composition | All components |
| `v-if` / `v-else-if` / `v-else` | All pages |
| `v-for` list rendering | `LaunchesView.vue`, `RocketsView.vue` |
| Dynamic `:class` and `:style` bindings | `StatusBadge.vue`, `StatCard.vue` |
| CSS Custom Properties (Variables) | `global.css`, all stylesheets |
| Responsive layout with CSS Grid | All pages |
| `backdrop-filter` glassmorphism | `Navbar.css` |
| CSS `@keyframes` animations | `StatusBadge.css`, skeleton loaders |

---

## The Core Concept: Singleton Composable

State is declared at **module scope** — outside the composable function — so 
every component that calls `useLaunches()` shares the exact same reactive 
instance:

```js
// Module-level: created once, shared across all components
const launches  = ref([]);
const isLoading = ref(false);
const error     = ref(null);

export default function useLaunches() {

    // Fetches only once regardless of how many components call this
    async function fetchLaunches() {
        if (fetched.value) return;
        // ...
    }

    // Filters and sorts reactively via computed — no re-fetching needed
    const filterLaunches = computed(() => {
        // search + filter + sort applied here
    });

    return { launches, filterLaunches, isLoading, error, ... };
}
```

`LaunchesView`, `HomeView`, and `LaunchDetailView` all consume the same 
composable and stay in sync automatically — no prop drilling, no Vuex, no Pinia.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/Cristianco9/vue-launchpad.git

# Navigate into the project
cd vue-launchpad

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Build for production

```bash
npm run build
```

---

## Tech Stack

- [Vue 3](https://vuejs.org/) — Composition API + `<script setup>`
- [Vite](https://vitejs.dev/) — Build tool and dev server
- [Vue Router 4](https://router.vuejs.org/) — Client-side routing with dynamic parameters
- Vanilla CSS — No UI framework, custom design system with CSS variables

---

## License

[MIT](./LICENSE) © 2026