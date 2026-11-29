## 從事件到畫面更新

把搜尋欄位視為輸入條件，作品陣列視為資料來源。每當條件改變，重算結果，然後更新清單和結果訊息。先用 DevTools 確認欄位與清單元素存在，再綁定事件。

## 讓輸入和重設走同一條流程

```html
<label for="search">搜尋作品</label>
<input id="search" type="search">
<button id="clear" type="button">清除搜尋</button>
<p id="result" role="status"></p>
<ul id="works"></ul>
```

```javascript
const titles = ['Weather Card', 'Grid Collection', 'Sign-up Form'];
const search = document.querySelector('#search');
const result = document.querySelector('#result');
const list = document.querySelector('#works');

function render() {
  const keyword = search.value.trim().toLowerCase();
  const matches = titles.filter(title => title.toLowerCase().includes(keyword));
  const cards = matches.map(title => {
    const item = document.createElement('li');
    item.textContent = title;
    return item;
  });
  list.replaceChildren(...cards);
  result.textContent = matches.length ? '找到 ' + matches.length + ' 項' : '沒有符合的作品';
}

search.addEventListener('input', render);
document.querySelector('#clear').addEventListener('click', () => {
  search.value = '';
  render();
  search.focus();
});
render();
```

把程式放在 body 結尾，或使用外部模組腳本，確保查找元素時頁面已解析。

## 常見錯誤與除錯

只呼叫 `append` 會讓舊資料留在清單，第二次輸入就開始重複。改用 `replaceChildren`。更新輸入框的 value 後，程式要明確呼叫 render。把使用者資料放進 `textContent` 可維持它的文字用途。

參考 [MDN DOM 介紹](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)。
