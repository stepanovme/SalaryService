import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'
import EmployeesView from '@/views/EmployeesView.vue'
import OperationsView from '@/views/OperationsView.vue'
import SalaryView from '@/views/SalaryView.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView,
      meta: {
        title: 'Дашборд',
        description: 'Ключевые финансовые показатели, статус выплат и активность компаний за текущий период.',
      },
    },
    {
      path: '/salary',
      name: 'salary',
      component: SalaryView,
      meta: {
        title: 'Зарплата',
        description: 'Табличный расчёт зарплаты с режимами просмотра для директора и бухгалтера.',
      },
    },
    {
      path: '/operations',
      name: 'operations',
      component: OperationsView,
      meta: {
        title: 'Операции',
        description: 'Движение средств, статусы согласования и приоритет финансовых операций.',
      },
    },
    {
      path: '/employees',
      name: 'employees',
      component: EmployeesView,
      meta: {
        title: 'Сотрудники',
        description: 'Состав команд, кадровые статусы и контроль нагрузки по подразделениям.',
      },
    },
  ],
})

router.beforeEach(async () => {
  const authStore = useAuthStore()
  const isAuthorized = await authStore.loadSession()

  if (!isAuthorized) {
    return false
  }

  return true
})

export default router
