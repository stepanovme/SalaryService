<script setup>
import { employees } from '@/data/mockData'
</script>

<template>
  <section class="page-section">
    <div class="page-header">
      <div>
        <h1 class="page-title">Сотрудники</h1>
        <p class="page-subtitle">Управление персоналом и штатным расписанием.</p>
      </div>

      <button class="primary-button" type="button">Добавить</button>
    </div>

    <div class="toolbar-card">
      <label class="search-field">
        <span class="search-field__icon">⌕</span>
        <input type="text" placeholder="Поиск сотрудника..." />
      </label>

      <select class="select-control">
        <option>Все отделы</option>
        <option>Руководство</option>
        <option>Бухгалтерия</option>
        <option>Продажи</option>
        <option>IT</option>
      </select>
    </div>

    <div class="employee-grid">
      <article v-for="employee in employees" :key="employee.name" class="employee-card">
        <div class="employee-card__header">
          <div class="employee-card__avatar">{{ employee.initials }}</div>
          <div>
            <div class="employee-card__name">{{ employee.name }}</div>
            <div class="employee-card__role">{{ employee.role }}</div>
          </div>
        </div>

        <div class="employee-card__contacts">
          <div>{{ employee.email }}</div>
          <div>{{ employee.phone }}</div>
        </div>

        <div class="employee-card__footer">
          <span class="table-tag">{{ employee.department }}</span>
          <span class="status-inline" :class="employee.statusClass">{{ employee.status }}</span>
        </div>
      </article>
    </div>
  </section>
</template>
