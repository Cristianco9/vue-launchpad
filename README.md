# Launchpad — SpaceX Explorer

A futuristic mission control interface built with **Vue 3 + Vite**, consuming 
the [SpaceX REST API v4](https://github.com/r-spacex/SpaceX-API). Designed as a 
learning project focused on **API consumption**, **composable architecture**, 
and **Vue Router with dynamic parameters**.

---

## Features

- Home dashboard with global mission statistics
- Full launch archive with real-time search, filters, and sorting
- Individual mission detail page with telemetry data and external links
- Rocket registry with technical specifications and images
- Skeleton loaders while data is fetching
- Animated card grid with `<TransitionGroup>`
- Fully responsive across desktop, tablet, and mobile
- Respects `prefers-reduced-motion` for accessibility

---

## Vue 3 Concepts Practiced

| Concept | Where |
|---|---|
| `fetch` + `async/await` in composables | `useSpaceX.js`, `useLaunches.js`, `useRockets.js` |
| `isLoading` / `error` / `data` state pattern | All composables |
| Module-level singleton pattern | `useLaunches.js`, `useRockets.js` |
| `ref()` and `computed()` | All composables and pages |
| `onMounted` lifecycle hook | `LaunchDetailView.vue` |
| Vue Router + dynamic routes `/:id` | `router/index.js`, `LaunchDetailView.vue` |
| `useRoute` and `useRouter` | `LaunchDetailView.vue` |
| `v-model` for real-time search | `LaunchesView.vue` |
| `<TransitionGroup>` animations | `LaunchesView.vue` |
| Props & component composition | All components |
| `v-if`, `v-else-if`, `v-else` | All pages |
| `v-for` list rendering | `LaunchesView.vue`, `RocketsView.vue` |
| Dynamic `:class` and `:style` bindings | `StatusBadge.vue`, `StatCard.vue` |
| CSS Custom Properties (Variables) | `global.css`, all stylesheets |
| Responsive layout with CSS Grid | All pages |

---

## The Core Concept: API Composables

Each composable wraps an API resource with a consistent reactive interface:

```js
// Reactive state declared at module scope — fetched only once
const launches  = ref([]);
const isLoading = ref(false);
const error     = ref(null);

export function useLaunches() {
    // Every component gets the same live data
    // Search, filter, and sort applied via computed()
    const filteredLaunches = computed(() => { ... });

    return { launches, filteredLaunches, isLoading, error, ... };
}
```

The singleton pattern means the API is called **once**, regardless of how many 
components or pages consume the composable. Filters and search update 
`filteredLaunches` reactively with zero re-fetching.

---

## API Reference

This project uses the **SpaceX REST API v4** — free, public, no API key required.

| Endpoint | Used in |
|---|---|
| `GET /launches` | `useLaunches.js` |
| `GET /launches/:id` | `useLaunches.js` → `LaunchDetailView` |
| `GET /rockets` | `useRockets.js` |

Base URL: `https://api.spacexdata.com/v4`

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

> No API key required. The SpaceX API is fully public and free to use.

---

## Tech Stack

- [Vue 3](https://vuejs.org/) — Composition API + `<script setup>`
- [Vite](https://vitejs.dev/) — Build tool and dev server
- [Vue Router 4](https://router.vuejs.org/) — Client-side routing with dynamic parameters
- [SpaceX REST API v4](https://github.com/r-spacex/SpaceX-API) — Public space mission data
- Vanilla CSS — No UI framework, all custom styles with CSS variables

---

## License

[MIT](./LICENSE) © 2026 Cristian Camilo