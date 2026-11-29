## 元件可以只負責一筆資料

Vue 和 React 的練習使用同一組合成作品。這堂課把每一筆作品交給 `ProjectItem`。函式元件用 props 接收資料並回傳 JSX。以大寫命名可讓 JSX 識別自訂元件。

## 在 JSX 裡組合列表

在 `Lesson.jsx` 定義 `ProjectItem`，再把 `visibleProjects` 傳給列表。切換上方模式時，可以用同一段 JSX 呈現精選及全部。

```jsx
function ProjectItem({ project }) {
  return <li><strong>{project.title}</strong> · {project.category}</li>
}

function ProjectList({ projects }) {
  if (projects.length === 0) return <p>沒有符合的作品</p>

  return (
    <ul>
      {projects.map(project => (
        <ProjectItem key={project.id} project={project} />
      ))}
    </ul>
  )
}
```

花括號可以放 JavaScript 表達式，例如 `projects.map`。瀏覽器執行建置後的 JavaScript。ZIP 內已有 Vite 設定，執行 `pnpm dev` 後即可編輯和看結果。

## 常見錯誤與除錯

`key` 要寫在 map 直接回傳的元件上，並且同層唯一、跨 render 穩定。React 用 `key` 辨認項目身分，`ProjectItem` 如果也需要 id，可從 `project.id` 取得。可用開發者工具 Console 找出漏了 key 的警告。

參考 [React JSX](https://react.dev/learn/writing-markup-with-jsx) 與 [Rendering Lists](https://react.dev/learn/rendering-lists)。
