## 草稿和已送出的條件分開

使用者編輯輸入框時，上一筆搜尋可能還在載入。用 draft 表示目前文字，用 submitted 表示已開始的請求。提交才更新 submitted，重試則延續該值。

## 接上可觀察的畫面狀態

在 `Lesson.vue` 使用同一個 submit 路徑處理 Enter 與點擊。列表在成功時出現，錯誤區另外提供重試按鈕。

```vue
<form @submit.prevent="submit">
  <label for="query">搜尋商品</label>
  <input id="query" v-model="draft" type="search">
  <button type="submit">搜尋</button>
</form>
<p role="status">{{ message }}</p>
<button v-if="state.kind === 'error'" type="button" @click="load(submitted)">重試</button>
```

在測試中先輸入、送出，再等待使用者看得到的結果。載入中可重複送出新條件時，要取消舊工作或比對版本。元件離開也應清理尚未完成的工作。

## 測試使用者真正看得到的行為

ZIP 的測試先模擬一次失敗，輸入其他文字但先不送出，點擊重試檢查結果是否沿用上一筆。再查不存在的商品，確認顯示空資料。透過角色與標籤選擇元素，可同時檢查操作名稱是否存在。

參考 [Vue 事件處理](https://vuejs.org/guide/essentials/event-handling.html) 與 [Vue Testing](https://vuejs.org/guide/scaling-up/testing.html)。
