## 先分清楚狀態該存在哪裡

分類需要在網址分享、返回頁面時保留，放路由 query。選取清單讓同一頁面會話的不同路由共用，放 Pinia。兩個責任獨立後，可以分別測試網址、篩選與選取。

## 用 composable 封裝網址契約

在 `useCatalogQuery.js` 以 `useRoute` 讀取條件。顯示摘要與清單時用 RouterLink 傳入相同的 query。

```js
export function useCatalogQuery() {
  const route = useRoute()
  const router = useRouter()
  const category = computed(() => route.query.category === 'desk' ? 'desk' : 'all')

  function setCategory(value) {
    return router.push({
      path: route.path,
      query: value === 'desk' ? { category: 'desk' } : {},
    })
  }
  return { category, setCategory }
}
```

在同一個組合式函式整理允許的分類值，可以處理手動改網址時遇到的無效條件。Pinia 的 store 可由父與子層讀取，修改經過 toggle action。若要解構響應式值，使用 storeToRefs。

## 從摘要頁返回驗證

選「桌面」，選取一件，再開摘要。返回清單時兩份狀態都應維持。重新整理或分享時，分類以網址為準。未做持久化的 Pinia 選取會在新會話重新開始。隔離預覽可用頁內連結，下載專案使用 hash 路由。

參考 [Vue Router Composition API](https://router.vuejs.org/guide/advanced/composition-api.html) 與 [Pinia Core Concepts](https://pinia.vuejs.org/core-concepts/)。
