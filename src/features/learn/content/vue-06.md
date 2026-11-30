## 用行為差異定義元件邊界

「更新摘要」和「匯出報表」共享忙碌及控制外觀，但事件的業務作用不同。整理控制元件後，各使用端仍握有自己的狀態與操作。

## 定義 variant、busy 與 action

在 `ReportAction.vue` 使用原生按鈕，透過 slot 給文案。當操作忙碌就停用按鈕，狀態在相鄰的 `role="status"` 宣告。

```vue
<button type="button" :class="variant" :disabled="busy" @click="$emit('action')">
  <slot />
</button>
```

如果元件需要支援自訂 icon，保留可及名稱，避免重複宣告圖示與文案。把色彩放在設計 token 中。

## 驗收實際使用方式

由鍵盤啟動兩種操作，再確認忙碌期間無法重複啟動。測試用文案和角色定位，避免依賴設計 class 的私有命名。

參考 [Vue 元件與事件](https://vuejs.org/guide/components/events.html) 與 [Vue Testing](https://vuejs.org/guide/scaling-up/testing.html)。
