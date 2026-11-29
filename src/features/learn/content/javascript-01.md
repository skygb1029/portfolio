## 先決定資料的形狀

把每項作品當成物件，以陣列保存多筆資料。固定使用 `id` 和 `title` 這類名稱，之後畫面就能依資料更新。使用 `const` 建立無需重新指定的值，遇到要改值的計數器或狀態才考慮 `let`。

## 一次完成篩選與轉換

先規範輸入和輸出。這題接收作品物件陣列和關鍵字，回傳標題字串陣列。`filter` 選出符合條件的資料，`map` 轉成想顯示的值。

```javascript
const works = [
  { id: 'weather', title: 'Weather Card' },
  { id: 'grid', title: 'Grid Collection' },
  { id: 'form', title: 'Sign-up Form' },
];

function findTitles(records, keyword) {
  const term = keyword.trim().toLowerCase();
  return records
    .filter(work => work.title.toLowerCase().includes(term))
    .map(work => work.title);
}

console.log(findTitles(works, ' GRID ')); // ['Grid Collection']
console.log(findTitles(works, 'xyz'));   // []
```

這題的空字串要回傳所有標題。因為每個字串都包含空字串，篩選可以自然得到全部資料。試著加上 `console.log(findTitles(works, ''))` 確認。

## 常見錯誤與除錯

在原清單上反覆改值，後續查詢會失去初始資料。用原始陣列重新查詢，並另外產生結果。若一開始就將物件轉成字串，後續也會丟失 id 等欄位。先判斷是否符合，再選出畫面要用的欄位。

參考 [MDN JavaScript 指南](https://developer.mozilla.org/zh-TW/docs/Web/JavaScript/Guide)。
