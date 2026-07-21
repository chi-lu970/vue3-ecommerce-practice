<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <!-- 分類篩選 -->
    <div class="flex gap-2 flex-wrap mb-6">
      <button
        @click="selectedCategory = null"
        :class="['px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
          selectedCategory === null ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200']"
      >全部</button>
      <button
        v-for="cat in categories"
        :key="cat.id"
        @click="selectedCategory = cat.id"
        :class="['px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
          selectedCategory === cat.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200']"
      >{{ cat.name }}</button>
    </div>

    <!-- 錯誤訊息 -->
    <div v-if="error" class="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{{ error }}</div>

    <!-- 載入中 -->
    <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div v-for="i in 8" :key="i" class="bg-gray-100 rounded-xl h-72 animate-pulse" />
    </div>

    <!-- 商品列表 -->
    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <ProductCard v-for="p in products" :key="p.id" :product="p" />
    </div>

    <!-- 無商品 -->
    <p v-if="!loading && products.length === 0" class="text-center text-gray-400 mt-16">目前沒有商品</p>

    <!-- 分頁 -->
    <div v-if="!loading && products.length > 0" class="flex justify-center gap-2 mt-8">
      <button
        @click="page--"
        :disabled="page === 1"
        class="px-4 py-2 text-sm rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50"
      >上一頁</button>
      <span class="px-4 py-2 text-sm">第 {{ page }} 頁</span>
      <button
        @click="page++"
        :disabled="products.length < pageSize"
        class="px-4 py-2 text-sm rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50"
      >下一頁</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { getProducts } from '../api/products'
import { getCategories } from '../api/categories'
import ProductCard from '../components/ProductCard.vue'
import type { Product } from '../types/product'
import type { Category } from '../types/category'

const products = ref<Product[]>([])
const categories = ref<Category[]>([])
const selectedCategory = ref<number | null>(null)
const page = ref(1)
const pageSize = 8
const loading = ref(false)
const error = ref('')

async function fetchProducts() {
  loading.value = true
  error.value = ''
  try {
    const params: Record<string, any> = { pageNumber: page.value, pageSize }
    if (selectedCategory.value) params.categoryId = selectedCategory.value
    const res = await getProducts(params)
    products.value = res.data.data ?? []
  } catch {
    error.value = '載入商品失敗，請稍後再試'
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  const res = await getCategories()
  categories.value = res.data.data ?? []
  await fetchProducts()
})

watch([page, selectedCategory], () => {
  if (selectedCategory.value) page.value = 1
  fetchProducts()
})
</script>
