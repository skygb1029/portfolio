## 先區分父層和子層更新

顯示提示文字只改變父層的一小部分。若同時把新物件傳給報表元件，子層無法沿用上一份 prop。先記一個固定操作序列再比較。

## 穩定資料契約

在 `Lesson.vue` 傳資料原本的引用。資料真正變更時，以新物件明確更新。示範使用子元件 `onUpdated` 觀測已完成的 DOM 更新次數。

```vue
<ReportTile :report="report" />
<button type="button" @click="hintCount++">更新提示</button>
```

Vue 開發模式可加 `onRenderTracked` 與 `onRenderTriggered` 查看因何追蹤或觸發。這些鉤子主要用於除錯，在製作正式效能證據時另外記錄實際資料與量測環境。

## 對照相同操作

先選不穩定版，再按三次更新提示。換穩定版重做相同步驟。最後按更新營收，確認有實際資料變動的操作仍被渲染。

參考 [Vue Performance](https://vuejs.org/guide/best-practices/performance.html)。
