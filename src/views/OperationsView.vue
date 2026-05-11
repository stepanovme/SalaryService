<script setup>
import { operations } from '@/data/mockData'
</script>

<template>
  <section class="page-section">
    <div class="page-header">
      <div>
        <h1 class="page-title">Операции</h1>
        <p class="page-subtitle">История всех финансовых транзакций.</p>
      </div>

      <button class="primary-button" type="button">Новая операция</button>
    </div>

    <div class="toolbar-card">
      <label class="search-field">
        <span class="search-field__icon">⌕</span>
        <input type="text" placeholder="Поиск по операциям..." />
      </label>

      <button class="ghost-button" type="button">Фильтры</button>
    </div>

    <article class="table-panel">
      <table class="data-table">
        <thead>
          <tr>
            <th>ID / Дата</th>
            <th>Контрагент</th>
            <th>Категория</th>
            <th>Статус</th>
            <th class="align-right">Сумма</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in operations" :key="item.id">
            <td>
              <div class="cell-title">{{ item.id }}</div>
              <div class="cell-subtitle">{{ item.date }}</div>
            </td>
            <td class="cell-strong">{{ item.counterparty }}</td>
            <td><span class="table-tag">{{ item.category }}</span></td>
            <td><span class="status-tag" :class="item.statusClass">{{ item.status }}</span></td>
            <td class="align-right amount-cell" :class="item.amountClass">{{ item.amount }}</td>
          </tr>
        </tbody>
      </table>
    </article>
  </section>
</template>
