<template>
  <div class="max-w-2xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-900 mb-6">結帳確認</h1>

    <div v-if="loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>

    <div v-else-if="!cartStore.cart || cartStore.cart.items.length === 0"
      class="text-center py-20 text-gray-400">
      <p>購物車是空的</p>
      <RouterLink to="/" class="mt-4 inline-block text-indigo-600 hover:underline text-sm">去逛逛</RouterLink>
    </div>

    <div v-else>
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm p-5 mb-4">
        <h2 class="font-semibold text-gray-800 mb-3">訂單明細</h2>
        <div class="space-y-2">
          <div v-for="item in cartStore.cart.items" :key="item.id"
            class="flex justify-between text-sm text-gray-600">
            <span>{{ item.productName }} × {{ item.quantity }}</span>
            <span>NT$ {{ item.subtotal.toLocaleString() }}</span>
          </div>
        </div>
        <div class="border-t border-gray-100 mt-3 pt-3 flex justify-between font-bold text-gray-900">
          <span>總計</span>
          <span>NT$ {{ cartStore.cart.totalAmount.toLocaleString() }}</span>
        </div>
      </div>

      <div v-if="errMsg" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">{{ errMsg }}</div>

      <button
        @click="handleCheckout"
        :disabled="submitting"
        class="w-full py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors"
      >
        {{ submitting ? '處理中...' : '確認下單' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore'
import { createOrder } from '../api/orders'

const cartStore = useCartStore()
const router = useRouter()
const loading = ref(false)
const submitting = ref(false)
const errMsg = ref('')

onMounted(async () => {
  loading.value = true
  await cartStore.fetchCart()
  loading.value = false
})

async function handleCheckout() {
  submitting.value = true
  errMsg.value = ''
  try {
    const res = await createOrder()
    if (res.data.data) {
      cartStore.clearCart()
      router.push(`/orders/${res.data.data.id}`)
    } else {
      errMsg.value = res.data.message ?? '結帳失敗'
    }
  } catch (e: any) {
    errMsg.value = e?.response?.data?.message ?? e.message ?? '系統錯誤，請稍後再試'
  } finally {
    submitting.value = false
  }
}
</script>
