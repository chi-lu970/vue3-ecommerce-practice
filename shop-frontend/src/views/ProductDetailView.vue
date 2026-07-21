<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <div v-if="loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-600 p-4 rounded-lg">{{ error }}</div>

    <div v-else-if="product" class="grid md:grid-cols-2 gap-8">
      <img
        :src="product.imageUrl ?? 'https://placehold.co/400x300?text=No+Image'"
        :alt="product.name"
        class="w-full rounded-xl object-cover aspect-square"
      />
      <div class="flex flex-col">
        <p class="text-sm text-indigo-500 font-medium">{{ product.categoryName }}</p>
        <h1 class="text-2xl font-bold text-gray-900 mt-1">{{ product.name }}</h1>
        <p class="text-gray-500 mt-3 leading-relaxed">{{ product.description ?? '無商品描述' }}</p>
        <div class="mt-6">
          <span class="text-3xl font-bold text-gray-900">NT$ {{ product.price.toLocaleString() }}</span>
        </div>
        <p class="text-sm text-gray-400 mt-2">庫存：{{ product.stock }} 件</p>

        <div class="flex items-center gap-3 mt-6">
          <label class="text-sm text-gray-600">數量</label>
          <input
            v-model.number="quantity"
            type="number"
            :min="1"
            :max="product.stock"
            class="w-20 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        <div v-if="successMsg" class="mt-4 bg-green-50 text-green-600 p-3 rounded-lg text-sm">{{ successMsg }}</div>
        <div v-if="errMsg" class="mt-4 bg-red-50 text-red-600 p-3 rounded-lg text-sm">{{ errMsg }}</div>

        <button
          @click="addToCart"
          :disabled="product.stock === 0 || adding"
          class="mt-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {{ product.stock === 0 ? '已售完' : adding ? '加入中...' : '加入購物車' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProduct } from '../api/products'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'
import type { Product } from '../types/product'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const cartStore = useCartStore()

const product = ref<Product | null>(null)
const loading = ref(false)
const error = ref('')
const adding = ref(false)
const quantity = ref(1)
const successMsg = ref('')
const errMsg = ref('')

onMounted(async () => {
  loading.value = true
  try {
    const res = await getProduct(Number(route.params.id))
    product.value = res.data.data
    if (!product.value) error.value = '找不到此商品'
  } catch {
    error.value = '找不到此商品'
  } finally {
    loading.value = false
  }
})

async function addToCart() {
  if (!auth.isLoggedIn) {
    router.push('/login')
    return
  }
  adding.value = true
  errMsg.value = ''
  successMsg.value = ''
  try {
    await cartStore.addItem(product.value!.id, quantity.value)
    successMsg.value = '已加入購物車！'
  } catch (e: any) {
    errMsg.value = e?.response?.data?.message ?? e.message
  } finally {
    adding.value = false
  }
}
</script>
