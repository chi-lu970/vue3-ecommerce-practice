<template>
  <div class="max-w-3xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-900 mb-6">購物車</h1>

    <div v-if="cartStore.loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>

    <div v-else-if="!cartStore.cart || cartStore.cart.items.length === 0"
      class="text-center py-20 text-gray-400">
      <p class="text-lg">購物車是空的</p>
      <RouterLink to="/" class="mt-4 inline-block text-indigo-600 hover:underline text-sm">去逛逛</RouterLink>
    </div>

    <div v-else>
      <div class="space-y-3">
        <div
          v-for="item in cartStore.cart.items"
          :key="item.id"
          class="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4"
        >
          <div class="flex-1 min-w-0">
            <p class="font-medium text-gray-800 truncate">{{ item.productName }}</p>
            <p class="text-sm text-gray-400 mt-0.5">單價 NT$ {{ item.unitPrice.toLocaleString() }}</p>
          </div>
          <div class="flex items-center gap-2">
            <button
              @click="changeQty(item.id, item.quantity - 1)"
              :disabled="item.quantity <= 1"
              class="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >-</button>
            <span class="w-8 text-center text-sm font-medium">{{ item.quantity }}</span>
            <button
              @click="changeQty(item.id, item.quantity + 1)"
              class="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50"
            >+</button>
          </div>
          <p class="w-28 text-right font-semibold text-gray-800">NT$ {{ item.subtotal.toLocaleString() }}</p>
          <button @click="remove(item.id)" class="text-red-400 hover:text-red-600 text-lg ml-2">&times;</button>
        </div>
      </div>

      <div v-if="errMsg" class="mt-4 bg-red-50 text-red-600 p-3 rounded-lg text-sm">{{ errMsg }}</div>

      <div class="mt-6 bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center justify-between">
        <div>
          <p class="text-sm text-gray-500">總計</p>
          <p class="text-2xl font-bold text-gray-900 mt-0.5">NT$ {{ cartStore.cart.totalAmount.toLocaleString() }}</p>
        </div>
        <RouterLink
          to="/checkout"
          class="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors"
        >
          前往結帳
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useCartStore } from '../stores/cartStore'

const cartStore = useCartStore()
const errMsg = ref('')

onMounted(() => cartStore.fetchCart())

async function changeQty(id: number, qty: number) {
  errMsg.value = ''
  try {
    await cartStore.updateItem(id, qty)
  } catch (e: any) {
    errMsg.value = e?.response?.data?.message ?? e.message
  }
}

async function remove(id: number) {
  errMsg.value = ''
  try {
    await cartStore.removeItem(id)
  } catch (e: any) {
    errMsg.value = e?.response?.data?.message ?? e.message
  }
}
</script>
