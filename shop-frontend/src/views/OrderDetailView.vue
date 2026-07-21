<template>
  <div class="max-w-2xl mx-auto px-4 py-8">
    <div v-if="loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-600 p-4 rounded-lg">{{ error }}</div>

    <div v-else-if="order">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">訂單 #{{ order.id }}</h1>
          <p class="text-sm text-gray-400 mt-1">{{ formatDate(order.createdAt) }}</p>
        </div>
        <span :class="['text-sm px-3 py-1 rounded-full font-medium', statusClass(order.status)]">
          {{ statusLabel(order.status) }}
        </span>
      </div>

      <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <h2 class="font-semibold text-gray-800 mb-3">商品明細</h2>
        <div class="space-y-3">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="flex justify-between items-center text-sm"
          >
            <div>
              <p class="font-medium text-gray-800">{{ item.productName }}</p>
              <p class="text-gray-400">NT$ {{ item.unitPrice.toLocaleString() }} × {{ item.quantity }}</p>
            </div>
            <p class="font-semibold text-gray-800">NT$ {{ item.subtotal.toLocaleString() }}</p>
          </div>
        </div>
        <div class="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold text-gray-900">
          <span>總計</span>
          <span>NT$ {{ order.totalAmount.toLocaleString() }}</span>
        </div>
      </div>

      <RouterLink to="/orders" class="mt-6 inline-block text-indigo-600 hover:underline text-sm">
        &larr; 返回訂單列表
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getOrder } from '../api/orders'
import type { Order } from '../types/order'

const route = useRoute()
const order = ref<Order | null>(null)
const loading = ref(false)
const error = ref('')

onMounted(async () => {
  loading.value = true
  try {
    const res = await getOrder(Number(route.params.id))
    order.value = res.data.data
    if (!order.value) error.value = '找不到此訂單'
  } catch (e: any) {
    if (e?.response?.status === 403) error.value = '無權限存取此訂單'
    else if (e?.response?.status === 404) error.value = '找不到此訂單'
    else error.value = '系統錯誤，請稍後再試'
  } finally {
    loading.value = false
  }
})

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })
}

const statusMap: Record<Order['status'], string> = {
  Pending: '待付款', Paid: '已付款', Shipped: '已出貨', Completed: '已完成', Cancelled: '已取消',
}
function statusLabel(s: Order['status']) { return statusMap[s] ?? s }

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
