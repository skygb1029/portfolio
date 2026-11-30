## 分清三種工作如何排隊

事件回呼先跑同步程式。Promise 的反應依微任務排程。計時器只保證回呼在指定延遲後有機會進入 task，主執行緒忙碌時仍需要等待。

## 重現主執行緒上的等待

在 `app.js` 比較兩種排程，並測一次固定約 65ms 的同步工作。錄製 DevTools Performance，確認輸入與繪製需要等待目前 task 完成。

```js
const id = setTimeout(() => log('計時器'), 0)
Promise.resolve().then(() => log('微任務'))
log('同步')
// 清理時使用 clearTimeout(id)；微任務可用版本檢查。
```

同步工作約超過 50ms 可在支援 Long Tasks API 的環境被觀察。這堂示範顯示自身的同步工作耗時。JS 的執行時間及瀏覽器中的完整長任務紀錄各有不同度量邊界。

## 排查記憶體持續增長

重複掛載與卸載同一功能，在籌備值一致的情境拍 Heap Snapshot。檢查是否有監聽器或計時器仍透過閉包保留已卸載元件。釋放相應的訂閱與參照，再重測保留路徑。單次擷取的大小波動也可能來自 GC。

參考 [HTML 事件迴圈](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops) 與 [Long Tasks API](https://w3c.github.io/longtasks/)。
