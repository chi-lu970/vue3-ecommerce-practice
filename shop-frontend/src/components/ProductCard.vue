<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
    <RouterLink :to="`/products/${product.id}`">
      <img
        :src="product.imageUrl ?? 'https://placehold.co/400x300?text=No+Image'"
        :alt="product.name"
        class="w-full h-48 object-cover"
      />
    </RouterLink>
    <div class="p-4">
      <p class="text-xs text-indigo-500 font-medium mb-1">{{ product.categoryName }}</p>
      <RouterLink :to="`/products/${product.id}`">
        <h3 class="font-semibold text-gray-800 hover:text-indigo-600 truncate">{{ product.name }}</h3>
      </RouterLink>
      <p class="text-sm text-gray-400 mt-1 truncate">{{ product.description ?? '' }}</p>
      <div class="flex items-center justify-between mt-3">
        <span class="text-lg font-bold text-gray-900">NT$ {{ product.price.toLocaleString() }}</span>
        <span class="text-xs text-gray-400">庫存 {{ product.stock }}</span>
      </div>
      <button
        @click="addToCart"
        :disabled="product.stock === 0 || adding"
        class="mt-3 w-full py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {{ product.stock === 0 ? '已售完' : adding ? '加入中...' : '加入購物車' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'
import { useRouter } from 'vue-router'
import type { Product } from '../types/product'

const props = defineProps<{ product: Product }>()
const auth = useAuthStore()
const cartStore = useCartStore()
const router = useRouter()
const adding = ref(false)
const errorMsg = ref('')

async function addToCart() {
  if (!auth.isLoggedIn) {
    router.push('/login')
    return
  }
  adding.value = true
  try {
    await cartStore.addItem(props.product.id, 1)
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message ?? e.message
  } finally {
    adding.value = false
  }
}
</script>
