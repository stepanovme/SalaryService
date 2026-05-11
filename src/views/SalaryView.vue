<script setup>
import { computed, reactive, ref } from 'vue'

import { salaryRows } from '@/data/mockData'

const currentView = ref('accountant')
const showFilters = ref(false)
const globalSearch = ref('')

const filters = reactive({
  company: '',
  employee: '',
  manager: '',
  office: '',
  advance: '',
  salary: '',
  withheld: '',
  vacation: '',
  sickLeave: '',
  accrued: '',
  ndfl: '',
  contributions: '',
  total: '',
  comment: '',
})

const officeOptions = computed(() => [...new Set(salaryRows.map((row) => row.office))])
const companyOptions = computed(() => [...new Set(salaryRows.map((row) => row.company))])

function normalize(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}

function matchesField(value, filterValue) {
  if (!filterValue) {
    return true
  }

  return normalize(value).includes(normalize(filterValue))
}

function parseMoney(value) {
  const numeric = String(value ?? '')
    .replace(/[^\d,-]/g, '')
    .replace(',', '.')

  if (!numeric || numeric === '-') {
    return 0
  }

  return Number(numeric) || 0
}

function formatMoney(value) {
  return `${new Intl.NumberFormat('ru-RU').format(value)} ₽`
}

function aggregateRows(rows) {
  return {
    advance: formatMoney(rows.reduce((sum, row) => sum + parseMoney(row.advance), 0)),
    salary: formatMoney(rows.reduce((sum, row) => sum + parseMoney(row.salary), 0)),
    withheld: formatMoney(rows.reduce((sum, row) => sum + parseMoney(row.withheld), 0)),
    vacation: formatMoney(rows.reduce((sum, row) => sum + parseMoney(row.vacation), 0)),
    sickLeave: formatMoney(rows.reduce((sum, row) => sum + parseMoney(row.sickLeave), 0)),
    accrued: formatMoney(rows.reduce((sum, row) => sum + parseMoney(row.accrued), 0)),
    ndfl: formatMoney(rows.reduce((sum, row) => sum + parseMoney(row.ndfl), 0)),
    contributions: formatMoney(rows.reduce((sum, row) => sum + parseMoney(row.contributions), 0)),
    total: formatMoney(rows.reduce((sum, row) => sum + parseMoney(row.total), 0)),
  }
}

const filteredSalaryRows = computed(() => {
  return salaryRows.filter((row) => {
    const matchesSearch =
      !globalSearch.value ||
      matchesField(
        [
          row.company,
          row.employee,
          row.manager.name,
          row.office,
          row.comment,
        ].join(' '),
        globalSearch.value,
      )

    return (
      matchesSearch &&
      matchesField(row.company, filters.company) &&
      matchesField(row.employee, filters.employee) &&
      matchesField(row.manager.name, filters.manager) &&
      matchesField(row.office, filters.office) &&
      matchesField(row.advance, filters.advance) &&
      matchesField(row.salary, filters.salary) &&
      matchesField(row.withheld, filters.withheld) &&
      matchesField(row.vacation, filters.vacation) &&
      matchesField(row.sickLeave, filters.sickLeave) &&
      matchesField(row.accrued, filters.accrued) &&
      matchesField(row.ndfl, filters.ndfl) &&
      matchesField(row.contributions, filters.contributions) &&
      matchesField(row.total, filters.total) &&
      matchesField(row.comment, filters.comment)
    )
  })
})

const groupedSalaryRows = computed(() => {
  const groups = new Map()

  filteredSalaryRows.value.forEach((row) => {
    if (!groups.has(row.company)) {
      groups.set(row.company, [])
    }

    groups.get(row.company).push(row)
  })

  return [...groups.entries()].map(([company, rows]) => ({
    company,
    rows,
    totals: aggregateRows(rows),
  }))
})

const overallTotals = computed(() => aggregateRows(filteredSalaryRows.value))

const directorSummary = computed(() =>
  groupedSalaryRows.value.map((group) => ({
    company: group.company,
    headcount: group.rows.length,
    accrued: group.totals.accrued,
    deductions: group.totals.withheld,
    ndfl: group.totals.ndfl,
    contributions: group.totals.contributions,
    payout: group.totals.total,
    status: 'Готово',
  })),
)

function resetFilters() {
  globalSearch.value = ''
  Object.keys(filters).forEach((key) => {
    filters[key] = ''
  })
}
</script>

<template>
  <section class="page-section">
    <div class="page-header">
      <div>
        <h1 class="page-title">Зарплата</h1>
        <p class="page-subtitle">Управление начислениями и выплатами сотрудников.</p>
      </div>

      <div class="header-actions">
        <div class="segmented-control">
          <button
            type="button"
            class="segmented-button"
            :class="{ 'is-active': currentView === 'accountant' }"
            @click="currentView = 'accountant'"
          >
            Бухгалтер
          </button>
          <button
            type="button"
            class="segmented-button"
            :class="{ 'is-active': currentView === 'director' }"
            @click="currentView = 'director'"
          >
            Директор
          </button>
        </div>

        <button class="primary-button" type="button">Начислить</button>
      </div>
    </div>

    <div class="toolbar-card">
      <label class="search-field">
        <span class="search-field__icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="m20 20-3.75-3.75M10.75 17a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </span>
        <input v-model="globalSearch" type="text" placeholder="Поиск сотрудника или компании..." />
      </label>

      <div class="toolbar-actions">
        <button class="ghost-button" type="button" @click="showFilters = !showFilters">Фильтры</button>
        <button class="ghost-button" type="button">Импорт</button>
        <button class="ghost-button" type="button">Экспорт</button>
      </div>
    </div>

    <div v-if="showFilters && currentView === 'accountant'" class="filter-panel">
      <div class="filter-grid">
        <label class="filter-field">
          <span>Компания</span>
          <select v-model="filters.company">
            <option value="">Все компании</option>
            <option v-for="company in companyOptions" :key="company" :value="company">{{ company }}</option>
          </select>
        </label>
        <label class="filter-field">
          <span>Сотрудник</span>
          <input v-model="filters.employee" type="text" placeholder="Имя сотрудника" />
        </label>
        <label class="filter-field">
          <span>Руководитель</span>
          <input v-model="filters.manager" type="text" placeholder="Имя руководителя" />
        </label>
        <label class="filter-field">
          <span>Офис</span>
          <select v-model="filters.office">
            <option value="">Все офисы</option>
            <option v-for="office in officeOptions" :key="office" :value="office">{{ office }}</option>
          </select>
        </label>
        <label class="filter-field">
          <span>Аванс</span>
          <input v-model="filters.advance" type="text" placeholder="Например 45 000" />
        </label>
        <label class="filter-field">
          <span>Зарплата</span>
          <input v-model="filters.salary" type="text" placeholder="Например 55 000" />
        </label>
        <label class="filter-field">
          <span>Удержано</span>
          <input v-model="filters.withheld" type="text" placeholder="Например 13 000" />
        </label>
        <label class="filter-field">
          <span>Отпуск (оф)</span>
          <input v-model="filters.vacation" type="text" placeholder="Например 15 000" />
        </label>
        <label class="filter-field">
          <span>Больничные (оф)</span>
          <input v-model="filters.sickLeave" type="text" placeholder="Например 0" />
        </label>
        <label class="filter-field">
          <span>Начислено</span>
          <input v-model="filters.accrued" type="text" placeholder="Например 100 000" />
        </label>
        <label class="filter-field">
          <span>НДФЛ</span>
          <input v-model="filters.ndfl" type="text" placeholder="Например 13 000" />
        </label>
        <label class="filter-field">
          <span>Взносы</span>
          <input v-model="filters.contributions" type="text" placeholder="Например 30 000" />
        </label>
        <label class="filter-field">
          <span>Итого</span>
          <input v-model="filters.total" type="text" placeholder="Например 87 000" />
        </label>
        <label class="filter-field filter-field--wide">
          <span>Комментарий</span>
          <input v-model="filters.comment" type="text" placeholder="Поиск по комментарию" />
        </label>
      </div>

      <div class="filter-actions">
        <button class="ghost-button" type="button" @click="resetFilters">Сбросить</button>
      </div>
    </div>

    <article class="table-panel">
      <div class="table-scroll table-scroll--salary">
      <table v-if="currentView === 'accountant'" class="data-table data-table--salary">
        <thead>
          <tr>
            <th>№</th>
            <th>Компания</th>
            <th>Сотрудник</th>
            <th>Аванс</th>
            <th>Зарплата</th>
            <th>Удержано</th>
            <th>Отпуск (оф)</th>
            <th>Больничные (оф)</th>
            <th>Начислено</th>
            <th>НДФЛ</th>
            <th>Взносы</th>
            <th>Итого</th>
            <th>Комментарий</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="group in groupedSalaryRows" :key="group.company">
            <tr v-for="row in group.rows" :key="row.id">
              <td>{{ row.id }}</td>
              <td class="cell-strong">{{ row.company }}</td>
              <td>
                <div class="employee-cell">
                  <div class="employee-cell__name cell-strong">{{ row.employee }}</div>
                  <div class="employee-cell__meta">
                    <span class="manager-chip">
                      <span class="manager-chip__avatar">{{ row.manager.initials }}</span>
                      <span class="manager-chip__name">{{ row.manager.name }}</span>
                    </span>
                    <span class="employee-cell__office">{{ row.office }}</span>
                  </div>
                </div>
              </td>
              <td>{{ row.advance }}</td>
              <td>{{ row.salary }}</td>
              <td class="cell-strong amount-red">{{ row.withheld }}</td>
              <td class="amount-green">{{ row.vacation }}</td>
              <td class="amount-green">{{ row.sickLeave }}</td>
              <td class="cell-strong amount-blue">{{ row.accrued }}</td>
              <td>{{ row.ndfl }}</td>
              <td>{{ row.contributions }}</td>
              <td class="cell-strong">{{ row.total }}</td>
              <td>{{ row.comment }}</td>
            </tr>
            <tr class="table-subtotal">
              <td colspan="3" class="align-right">
                Итого по {{ group.company }}:
              </td>
              <td>{{ group.totals.advance }}</td>
              <td>{{ group.totals.salary }}</td>
              <td class="amount-red">{{ group.totals.withheld }}</td>
              <td class="amount-green">{{ group.totals.vacation }}</td>
              <td class="amount-green">{{ group.totals.sickLeave }}</td>
              <td class="amount-blue">{{ group.totals.accrued }}</td>
              <td>{{ group.totals.ndfl }}</td>
              <td>{{ group.totals.contributions }}</td>
              <td>{{ group.totals.total }}</td>
              <td />
            </tr>
          </template>
          <tr class="table-total">
            <td colspan="3" class="align-right">Итого:</td>
            <td>{{ overallTotals.advance }}</td>
            <td>{{ overallTotals.salary }}</td>
            <td class="amount-red">{{ overallTotals.withheld }}</td>
            <td class="amount-green">{{ overallTotals.vacation }}</td>
            <td class="amount-green">{{ overallTotals.sickLeave }}</td>
            <td class="amount-blue">{{ overallTotals.accrued }}</td>
            <td>{{ overallTotals.ndfl }}</td>
            <td>{{ overallTotals.contributions }}</td>
            <td>{{ overallTotals.total }}</td>
            <td />
          </tr>
        </tbody>
      </table>

      <table v-else class="data-table">
        <thead>
          <tr>
            <th>Компания</th>
            <th>Сотрудников</th>
            <th>Начислено</th>
            <th>Удержано</th>
            <th>НДФЛ</th>
            <th>Взносы</th>
            <th>К выплате</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in directorSummary" :key="item.company">
            <td class="cell-strong">{{ item.company }}</td>
            <td>{{ item.headcount }}</td>
            <td>{{ item.accrued }}</td>
            <td class="amount-red">{{ item.deductions }}</td>
            <td>{{ item.ndfl }}</td>
            <td>{{ item.contributions }}</td>
            <td class="amount-blue cell-strong">{{ item.payout }}</td>
            <td>
              <span
                class="status-tag"
                :class="item.status === 'Готово' ? 'success' : 'processing'"
              >
                {{ item.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      </div>
    </article>
  </section>
</template>
