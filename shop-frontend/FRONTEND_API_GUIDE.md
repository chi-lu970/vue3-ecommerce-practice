# Frontend API 串接說明

## 後端資訊

- **後端 Base URL**: `http://localhost:5000`
- **後端專案路徑**: `/Users/lvshaoqi/Developer/dotNetCorePct/ecommerce-app/backend`
- **後端啟動指令**: `~/.dotnet/dotnet run`（需先 cd 至後端目錄）

---

## Axios 設定（`src/api/axiosInstance.ts`）

```ts
const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' },
})
```

- **Request 攔截器**：自動從 `localStorage` 讀取 `token`，加入 `Authorization: Bearer <token>` header
- **Response 攔截器**：若回傳 401，自動清除 token 並導向 `/login`

---

## API 路由對應表

> 重要：後端路由使用**複數**命名，曾因後端 Controller 使用 `[controller]` token 導致路徑為單數（如 `/api/product`），已修正為明確複數路由。

| 前端呼叫路徑 | 後端實際路由 | 需要認證 |
|---|---|---|
| `/api/auth/register` | `AuthController` | 否 |
| `/api/auth/login` | `AuthController` | 否 |
| `/api/products` | `ProductController` | 否（寫入需 Admin） |
| `/api/products/{id}` | `ProductController` | 否（寫入需 Admin） |
| `/api/categories` | `CategoryController` | 否 |
| `/api/cart` | `CartController` | 是 |
| `/api/cart/items` | `CartController` | 是 |
| `/api/orders` | `OrderController` | 是 |
| `/api/orders/{id}` | `OrderController` | 是 |

---

## 統一回應格式

後端所有 API 回傳 `ApiResponse<T>`（定義於 `src/types/api.ts`）：

```ts
interface ApiResponse<T> {
  data: T | null
  message: string | null
}
```

使用範例：
```ts
const res = await getProducts()
const products = res.data.data ?? []  // res.data 是 ApiResponse，.data 才是實際資料
```

注意：`res.data` 是 axios 的 response body，`res.data.data` 才是後端的 `ApiResponse.data`。

---

## API 模組總覽（`src/api/`）

### `auth.ts`
```ts
login(dto: LoginDto)      // POST /api/auth/login
register(dto: RegisterDto) // POST /api/auth/register
```

### `products.ts`
```ts
getProducts(params?)         // GET  /api/products?pageNumber=&pageSize=&categoryId=
getProduct(id)               // GET  /api/products/{id}
createProduct(dto)           // POST /api/products  (需 Admin)
updateProduct(id, dto)       // PUT  /api/products/{id}  (需 Admin)
deleteProduct(id)            // DELETE /api/products/{id}  (需 Admin)
```

### `categories.ts`
```ts
getCategories()  // GET /api/categories
```

### `cart.ts`
```ts
getCart()                        // GET    /api/cart
addCartItem(dto)                 // POST   /api/cart/items
updateCartItem(id, dto)          // PUT    /api/cart/items/{id}
removeCartItem(id)               // DELETE /api/cart/items/{id}
```

### `orders.ts`
```ts
createOrder()    // POST /api/orders（結帳）
getOrders()      // GET  /api/orders
getOrder(id)     // GET  /api/orders/{id}
```

---

## 認證流程

1. 呼叫 `login()` 或 `register()`，取得 `{ token, email, fullName }`
2. `authStore` 將 token 存入 `localStorage`
3. 後續所有請求由 axios 攔截器自動帶上 `Authorization: Bearer <token>`
4. JWT payload 含 role 欄位，`authStore.isAdmin` 會解析 token 判斷是否為 Admin

---

## 啟動步驟

1. **啟動後端**（另開終端機）：
   ```bash
   cd /Users/lvshaoqi/Developer/dotNetCorePct/ecommerce-app/backend
   ~/.dotnet/dotnet run
   ```

2. **啟動前端**：
   ```bash
   cd /Users/lvshaoqi/Developer/vue3Pct/shop-frontend
   npm run dev
   ```

3. 前端預設跑在 `http://localhost:5173`，後端跑在 `http://localhost:5000`
