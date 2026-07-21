<template>
  <div class="max-w-3xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-900 mb-6">我的訂單</h1>

    <div v-if="loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-600 p-4 rounded-lg">{{ error }}</div>

    <div v-else-if="orders.length === 0" class="text-center py-20 text-gray-400">
      <p>還沒有任何訂單</p>
      <RouterLink to="/" class="mt-4 inline-block text-indigo-600 hover:underline text-sm">開始購物</RouterLink>
    </div>

    <div v-else class="space-y-4">
      <RouterLink
        v-for="order in orders"
        :key="order.id"
        :to="`/orders/${order.id}`"
        class="block bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow"
      >
        <div class="flex items-start justify-between">
          <div>
            <p class="font-semibold text-gray-900">訂單 #{{ order.id }}</p>
            <p class="text-sm text-gray-400 mt-0.5">{{ formatDate(order.createdAt) }}</p>
          </div>
          <div class="text-right">
            <span :class="['text-xs px-2.5 py-1 rounded-full font-medium', statusClass(order.status)]">
              {{ statusLabel(order.status) }}
            </span>
            <p class="text-sm font-bold text-gray-900 mt-1">NT$ {{ order.totalAmount.toLocaleString() }}</p>
          </div>
        </div>
        <p class="text-sm text-gray-500 mt-2">共 {{ order.items.length }} 項商品</p>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getOrders } from '../api/orders'
import type { Order } from '../types/order'

const orders = ref<Order[]>([])
const loading = ref(false)
const error = ref('')

onMounted(async () => {
  loading.value = true
  try {
    const res = await getOrders()
    orders.value = res.data.data ?? []
  } catch {
    error.value = '載入訂單失敗'
  } finally {
    loading.value = false
  }
})

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })
}

const statusMap: Record<Order['status'], string> = {
  Pending: '待付款',
  Paid: '已付款',
  Shipped: '已出貨',
  Completed: '已完成',
  Cancelled: '已取消',
}

function statusLabel(s: Order['status']) {
  return statusMap[s] ?? s
}

function statusClass(s: Order['status']) {
  const map: Record<Order['status'], string> = {
    Pending: 'bg-yellow-100 text-yellow-700',
    Paid: 'bg-blue-100 text-blue-700',
    Shipped: 'bg-indigo-100 text-indigo-700',
    Completed: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
  }
  return map[s] ?? 'bg-gray-100 text-gray-600'
}
</script>
