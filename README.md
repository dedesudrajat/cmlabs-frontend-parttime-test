# 🍽️ MealApp — cmlabs Frontend Pre-assessment Test

A responsive meal explorer built with **Nuxt 3** and **Tailwind CSS**, powered by [TheMealDB API](https://www.themealdb.com/api.php).

---

## 📸 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with featured ingredients |
| Ingredients | `/ingredients` | Full ingredient list with front-end search |
| Ingredient Detail | `/ingredients/:ingredient` | Meals filtered by ingredient, with search |
| Meal Detail | `/meals/:id` | Full recipe with instructions, ingredients & YouTube tutorial |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** >= 18.x
- **npm** >= 9.x

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/<your-account>/cmlabs-frontend-fulltime-test.git
cd cmlabs-frontend-fulltime-test

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack

| Technology | Usage |
|-----------|-------|
| **Nuxt 3** | SSR/SSG Framework (bonus requirement) |
| **Vue 3** | UI Framework with Composition API |
| **Tailwind CSS** | Utility-first styling |
| **TypeScript** | Type safety |

---

## 📁 Project Structure

```
mealapp/
├── assets/
│   └── css/main.css          # Global styles & animations
├── components/
│   ├── atoms/
│   │   ├── Breadcrumb.vue    # Navigation breadcrumb
│   │   ├── SearchBar.vue     # Reusable search input
│   │   └── SkeletonCard.vue  # Loading skeleton
│   ├── molecules/
│   │   ├── IngredientCard.vue # Single ingredient card
│   │   └── MealCard.vue       # Single meal card with image
│   └── organisms/
│       ├── IngredientList.vue # Ingredient grid + search
│       └── MealList.vue       # Meal grid + search
├── composables/
│   └── useMealApi.ts         # API composable (TheMealDB)
├── layouts/
│   └── default.vue           # Navbar + footer layout
├── pages/
│   ├── index.vue             # Home page
│   ├── ingredients/
│   │   ├── index.vue         # All ingredients
│   │   └── [ingredient].vue  # Meals by ingredient
│   └── meals/
│       └── [id].vue          # Meal detail page
├── app.vue
└── nuxt.config.ts
```

---

## ✅ Requirements Checklist

- [x] **Ingredients Page** — List of all ingredients from API
- [x] **Search Ingredients** — Front-end search by name
- [x] **Ingredients Detail Page** — Meals filtered by ingredient
- [x] **Search Meals** — Front-end search by meal name
- [x] **Meals Detail Page** (Optional ✨) — Full recipe with YouTube embed
- [x] **Atomic Component Architecture** — atoms / molecules / organisms
- [x] **Responsive** — Mobile, tablet, and desktop
- [x] **Nuxt 3** (bonus over plain Vue/React)
- [x] **Tailwind CSS**
- [x] **TypeScript**

---

## 🌐 API Endpoints Used

| Name | URL |
|------|-----|
| List Ingredients | `https://www.themealdb.com/api/json/v1/1/list.php?i=list` |
| Filter by Ingredient | `https://www.themealdb.com/api/json/v1/1/filter.php?i={name}` |
| Meal Detail | `https://www.themealdb.com/api/json/v1/1/lookup.php?i={id}` |

---

## 🎨 Design Decisions

- **Color palette**: Warm terracotta, cream and sage — evoking the feel of a rustic cookbook
- **Typography**: Playfair Display (display) + DM Sans (body) for an editorial, food-magazine feel
- **Atomic design**: All UI split into atoms → molecules → organisms for reusability
- **Skeleton loaders**: Smooth loading states on all data-fetching pages
- **Stagger animations**: Grid items reveal with a cascading fade-up effect

---

> Built for PT CMLABS INDONESIA DIGITAL — Front-end Developer Pre-assessment Test (FE-PT-02-2)
