import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as cartApi from '../api/cart'
import type { Cart } from '../types/cart'

export const useCartStore = defineStore('cart', () => {
  const cart = ref<Cart | null>(null)
  const loading = ref(false)

  const itemCount = computed(() =>
    cart.value?.items.reduce((sum, i) => sum + i.quantity, 0) ?? 0
  )

  async function fetchCart() {
    loading.value = true
    try {
      const res = await cartApi.getCart()
      cart.value = res.data.data
    } finally {
      loading.value = false
    }
  }

  async function addItem(productId: number, quantity: number) {
    const res = await cartApi.addCartItem({ productId, quantity })
    if (res.data.data) cart.value = res.data.data
    else throw new Error(res.data.message ?? '加入失敗')
  }

  async function updateItem(id: number, quantity: number) {
    const res = await cartApi.updateCartItem(id, { quantity })
    if (res.data.data) cart.value = res.data.data
    else throw new Error(res.data.message ?? '更新失敗')
  }

  async function removeItem(id: number) {
    const res = await cartApi.removeCartItem(id)
    if (res.data.data) cart.value = res.data.data
  }

  function clearCart() {
    cart.value = null
  }

  return { cart, loading, itemCount, fetchCart, addItem, updateItem, removeItem, clearCart }
})
