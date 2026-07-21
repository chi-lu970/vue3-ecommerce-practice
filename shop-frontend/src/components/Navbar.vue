<template>
  <nav class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
      <RouterLink to="/" class="text-xl font-bold text-indigo-600">ShopVue</RouterLink>

      <div class="flex items-center gap-4">
        <RouterLink to="/" class="text-sm text-gray-600 hover:text-indigo-600">商品</RouterLink>

        <template v-if="auth.isLoggedIn">
          <RouterLink to="/cart" class="relative text-sm text-gray-600 hover:text-indigo-600">
            購物車
            <span v-if="cartStore.itemCount > 0"
              class="absolute -top-2 -right-3 bg-indigo-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {{ cartStore.itemCount }}
            </span>
          </RouterLink>
          <RouterLink to="/orders" class="text-sm text-gray-600 hover:text-indigo-600">訂單</RouterLink>
          <span class="text-sm text-gray-500">{{ auth.fullName }}</span>
          <button @click="handleLogout" class="text-sm text-red-500 hover:text-red-700">登出</button>
        </template>

        <template v-else>
          <RouterLink to="/login" class="text-sm text-gray-600 hover:text-indigo-600">登入</RouterLink>
          <RouterLink to="/register"
            class="text-sm bg-indigo-600 text-white px-3 py-1.5 rounded-md hover:bg-indigo-700">
            註冊
          </RouterLink>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const cartStore = useCartStore()
const router = useRouter()

function handleLogout() {
  auth.logout()
  cartStore.clearCart()
  router.push('/login')
}
</script>
