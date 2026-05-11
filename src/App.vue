<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const authStore = useAuthStore()
const isSidebarCompact = ref(false)

const navigationItems = [
  {
    label: 'Дашборд',
    to: '/',
    icon: 'M4.75 4.75h5.5v5.5h-5.5zm9 0h5.5v5.5h-5.5zm-9 9h5.5v5.5h-5.5zm9 0h5.5v5.5h-5.5z',
  },
  {
    label: 'Зарплата',
    to: '/salary',
    icon: 'M5.75 6.25a2 2 0 0 1 2-2h6.7a2 2 0 0 1 1.42.59l2.24 2.24a2 2 0 0 1 .59 1.42v7.75a2 2 0 0 1-2 2h-8.95a2 2 0 0 1-2-2zm2.5 4.5h8m-8 3h5.5',
  },
  {
    label: 'Операции',
    to: '/operations',
    icon: 'M6 8.25h10.5m0 0-2.75-2.75m2.75 2.75-2.75 2.75M18 15.75H7.5m0 0 2.75-2.75M7.5 15.75l2.75 2.75',
  },
  {
    label: 'Сотрудники',
    to: '/employees',
    icon: 'M8.25 10a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm7.5 1.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm-7.5 6v-1a3.5 3.5 0 0 1 7 0v1m2.75 0v-.75a3 3 0 0 0-2.25-2.9',
  },
]

function isActivePath(path) {
  return route.path === path
}

function toggleSidebar() {
  isSidebarCompact.value = !isSidebarCompact.value
}
</script>

<template>
  <div class="shell" :class="{ 'shell--compact': isSidebarCompact }">
    <aside class="sidebar" :class="{ 'sidebar--compact': isSidebarCompact }">
      <div class="sidebar__brand">
        <div class="brand-logo">F</div>
        <div v-show="!isSidebarCompact" class="brand-text">FinERP</div>
      </div>

      <nav class="sidebar__nav" aria-label="Основная навигация">
        <RouterLink
          v-for="item in navigationItems"
          :key="item.to"
          :to="item.to"
          class="sidebar__link"
          :class="{ 'is-active': isActivePath(item.to) }"
        >
          <span class="sidebar__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                :d="item.icon"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
          <span v-show="!isSidebarCompact">{{ item.label }}</span>
        </RouterLink>
      </nav>

      <div class="sidebar__user">
        <div class="sidebar__avatar">{{ authStore.initials }}</div>
        <div v-show="!isSidebarCompact">
          <div class="sidebar__user-name">{{ authStore.shortName || authStore.displayName }}</div>
          <div class="sidebar__user-role">{{ authStore.role?.name || 'Пользователь' }}</div>
        </div>
      </div>
    </aside>

    <div class="content">
      <header class="topbar">
        <button class="icon-button" type="button" aria-label="Меню" @click="toggleSidebar">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </button>

        <label class="search-field search-field--top">
          <span class="search-field__icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="m20 20-3.75-3.75M10.75 17a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </span>
          <input type="text" placeholder="Поиск..." />
        </label>

        <button class="icon-button icon-button--right" type="button" aria-label="Уведомления">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 5.25a4 4 0 0 0-4 4v1.1c0 .77-.23 1.53-.66 2.17L6.25 14.1a1 1 0 0 0 .83 1.57h9.84a1 1 0 0 0 .83-1.57l-1.09-1.58A3.9 3.9 0 0 1 16 10.35v-1.1a4 4 0 0 0-4-4Zm-1.75 12.5a1.75 1.75 0 0 0 3.5 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </header>

      <main class="page">
        <RouterView />
      </main>
    </div>
  </div>
</template>
