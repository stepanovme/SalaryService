<script setup>
import { dashboardLatestOperations, dashboardStats } from '@/data/mockData'
</script>

<template>
  <section class="page-section">
    <div class="page-header">
      <div>
        <h1 class="page-title">Дашборд</h1>
        <p class="page-subtitle">Сводка по финансовым показателям за текущий месяц.</p>
      </div>

      <select class="select-control">
        <option>Апрель 2026</option>
        <option>Март 2026</option>
        <option>Февраль 2026</option>
      </select>
    </div>

    <div class="stats-grid">
      <article
        v-for="item in dashboardStats"
        :key="item.label"
        class="metric-card"
        :class="`metric-card--${item.tone}`"
      >
        <div class="metric-card__top">
          <div>
            <div class="metric-card__label">{{ item.label }}</div>
            <div class="metric-card__value">{{ item.value }}</div>
          </div>
          <div class="metric-card__icon">{{ item.icon }}</div>
        </div>
        <div class="metric-card__trend" :class="item.delta.startsWith('+') ? 'is-positive' : 'is-negative'">
          {{ item.delta }} <span>к прошлому месяцу</span>
        </div>
      </article>
    </div>

    <div class="dashboard-layout">
      <article class="panel">
        <div class="panel__title">Динамика расходов и доходов</div>
        <div class="chart-placeholder">
          <div class="chart-placeholder__grid" />
          <div class="chart-placeholder__message">График будет здесь</div>
        </div>
      </article>

      <article class="panel">
        <div class="panel__title">Последние операции</div>
        <div class="activity-list">
          <div
            v-for="item in dashboardLatestOperations"
            :key="item.id"
            class="activity-item"
          >
            <div>
              <div class="activity-item__title">{{ item.title }}</div>
              <div class="activity-item__meta">{{ item.date }}</div>
            </div>
            <div class="activity-item__amount" :class="item.amountClass">{{ item.amount }}</div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
