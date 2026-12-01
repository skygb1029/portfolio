export type Scenario = { label: string; input?: string; expected: unknown }
export type Experiment = {
  task: string
  examples: Scenario[]
  run: (input: string, index: number) => unknown
}

function sample(label: string, input: unknown, expected: unknown): Scenario {
  return { label, input: JSON.stringify(input, null, 2), expected }
}

function array(input: string): unknown[] {
  const value: unknown = JSON.parse(input)
  if (!Array.isArray(value) || value.length > 30) throw new Error('請輸入最多 30 項的 JSON 陣列。')
  return value
}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('請輸入 JSON 物件。')
  return value as Record<string, unknown>
}

function pause(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms))
}

function loopValues() {
  const shared = []
  const separate = []
  for (var i = 0; i < 3; i++) shared.push(() => i)
  for (let j = 0; j < 3; j++) separate.push(() => j)
  return { var: shared.map(read => read()), let: separate.map(read => read()) }
}

async function declarations() {
  const modulePath = '/learn-assets/interview/declarations.js'
  const { readDeclarations } = await import(/* @vite-ignore */ modulePath)
  return readDeclarations()
}

function createCounter() {
  let count = 0
  return () => ++count
}

function checkThis() {
  function read(this: { name: string } | undefined) { return this?.name ?? 'undefined' }
  const team = {
    name: 'JR',
    read,
    createReader() { return () => this.name },
  }
  const detached: () => string = team.read
  return { 獨立呼叫: detached(), 物件方法: team.read(), 箭頭函式: team.createReader().call({ name: '其他物件' }) }
}

function copyAndChange(deep: boolean) {
  const original = { items: [{ count: 1 }] }
  const copy = deep ? structuredClone(original) : { ...original }
  copy.items[0]!.count = 9
  return { 修改副本後的原始值: original.items[0]!.count, 副本: copy.items[0]!.count }
}

function compareSelectors() {
  const host = document.createElement('section')
  const content = document.createElement('div')
  content.className = 'content'
  const main = document.createElement('div')
  main.id = 'main'
  main.append(content)
  host.append(main)
  for (let index = 0; index < 600; index++) {
    const item = document.createElement('span')
    if (index < 200) item.className = 'content-span'
    const parent = index < 200 ? content : host
    parent.append(item)
  }
  const selectors = ['#main div.content span', '.content-span']
  const matches = selectors.map(value => [...host.querySelectorAll(value)])
  return { 候選span數: host.querySelectorAll('span').length, 祖先條件匹配: matches[0]!.length,
    單一類別匹配: matches[1]!.length, 同一批元素: matches[0]!.every((item, index) => item === matches[1]![index]) }
}

async function testDebounce(input: string, index: number) {
  const labels = array(input)
  let timer: ReturnType<typeof setTimeout> | undefined
  const ran: unknown[] = []
  function search(term: unknown) {
    clearTimeout(timer)
    timer = setTimeout(() => ran.push(term), 45)
  }
  labels.forEach(search)
  if (index === 1) clearTimeout(timer)
  await pause(65)
  return ran
}

async function limitTasks(input: string) {
  const { limit, delays } = object(JSON.parse(input))
  if (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > 5
    || !Array.isArray(delays) || delays.length > 8
    || delays.some(delay => typeof delay !== 'number' || !Number.isFinite(delay) || delay < 0 || delay > 300)) {
    throw new Error('limit 可填 1–5。delays 最多 8 筆，時間為 0–300 毫秒。')
  }
  let active = 0
  let peak = 0
  let cursor = 0
  const times: number[] = delays
  const results: number[] = new Array(times.length)
  async function worker() {
    while (cursor < times.length) {
      const position = cursor++
      active++
      peak = Math.max(peak, active)
      const duration = times[position]!
      await pause(duration)
      results[position] = duration
      active--
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, times.length) }, worker))
  return { 峰值: peak, 依輸入順序回傳: results }
}

async function latestSearch(index: number) {
  let version = 0
  let visible = '等待輸入'
  async function search(label: string, delay: number, fails: boolean) {
    const id = ++version
    try {
      await pause(delay)
      if (fails) throw new Error(label + ' 查詢失敗')
      if (id === version) visible = label + ' 的結果'
    } catch (error) {
      if (id === version && error instanceof Error) visible = error.message
    }
  }
  await Promise.all([search('A', 120, index === 0), search('B', 20, index === 1)])
  return visible
}

export const experiments: Record<string, Experiment> = {
  q1: {
    task: '先預測兩個迴圈的輸出，再看宣告前讀取會發生什麼事。',
    examples: [
      { label: '迴圈的閉包', expected: { var: [3, 3, 3], let: [0, 1, 2] } },
      { label: '宣告前讀取、const 物件', expected: { var: 'undefined', let: 'ReferenceError', const物件內容: 2, 賦值後: 3 } },
    ],
    run: (_, index) => index === 0 ? loopValues() : declarations(),
  },
  q2: {
    task: '建立兩個計數器。改變 A、B 的呼叫順序，觀察兩份私有狀態。',
    examples: [sample('A、A、B', ['A', 'A', 'B'], [1, 2, 1]), sample('兩個計數器交替', ['A', 'B', 'A', 'B'], [1, 1, 2, 2])],
    run: input => {
      const counters = { A: createCounter(), B: createCounter() }
      return array(input).map(key => {
        if (key !== 'A' && key !== 'B') throw new Error('這一題的計數器名稱是 A 或 B。')
        return counters[key]()
      })
    },
  },
  q3: {
    task: '預測同一個函式拆出來呼叫、當物件方法呼叫，或改用箭頭函式時的 this。',
    examples: [{ label: '三種呼叫方式', expected: { 獨立呼叫: 'undefined', 物件方法: 'JR', 箭頭函式: 'JR' } }],
    run: checkThis,
  },
  q4: {
    task: '修改副本裡的商品數量，查看原始物件是否一起變動。',
    examples: [
      { label: '展開運算子淺拷貝', expected: { 修改副本後的原始值: 9, 副本: 9 } },
      { label: 'structuredClone 深拷貝', expected: { 修改副本後的原始值: 1, 副本: 9 } },
    ],
    run: (_, index) => copyAndChange(index === 1),
  },
  q5: {
    task: '用 reduce 將每筆薪資累加到所屬部門，並驗證同部門與空陣列。',
    examples: [
      sample('跨部門、重複部門', [{ department: 'Sales', salary: 50000 }, { department: 'HR', salary: 45000 }, { department: 'Sales', salary: 60000 }], { Sales: 110000, HR: 45000 }),
      sample('零筆員工', [], {}),
    ],
    run: input => array(input).reduce<Record<string, number>>((totals, row) => {
      const { department, salary } = object(row)
      if (typeof department !== 'string' || typeof salary !== 'number' || !Number.isFinite(salary)) throw new Error('每筆需要字串 department 與有限數字 salary。')
      totals[department] = (totals[department] ?? 0) + salary
      return totals
    }, Object.create(null)),
  },
  q8: {
    task: '用實際 DOM 確認兩種選擇器能匹配同一批元素。祖先條件需要檢查結構，單一類別可直接表達意圖。配對結果由查詢 API 取得，樣式重算耗時可另外用瀏覽器效能面板查證。',
    examples: [{ label: '600 個 span 的配對結果', expected: { 候選span數: 600, 祖先條件匹配: 200, 單一類別匹配: 200, 同一批元素: true } }],
    run: compareSelectors,
  },
  unique: {
    task: '輸入 JSON 陣列，用 Set 保留第一次出現的值。試試內容相同的兩個物件。',
    examples: [sample('數字含重複值', [3, 1, 3, 2], [3, 1, 2]), sample('內容相同的物件', [{ id: 1 }, { id: 1 }], [{ id: 1 }, { id: 1 }])],
    run: input => [...new Set(array(input))],
  },
  'count-characters': {
    task: '修改 JSON 字串，按 Unicode 碼點計數，略過空白。',
    examples: [sample('空格、換行和符號', 'a a☀\n', { a: 2, '☀': 1 }), sample('只有空白', ' \t\n ', {})],
    run: input => {
      const value: unknown = JSON.parse(input)
      if (typeof value !== 'string') throw new Error('請輸入 JSON 字串，外層用雙引號。')
      const counts: Record<string, number> = Object.create(null)
      for (const char of value) {
        if (!/\s/u.test(char)) counts[char] = (counts[char] ?? 0) + 1
      }
      return counts
    },
  },
  'filter-object': {
    task: '修改欄位值。固定條件是保留大於零而且鍵名不是 c 的數字。',
    examples: [sample('混合欄位', { a: 0, b: 4, c: 2 }, { b: 4 }), sample('沒有符合條件的欄位', { c: 5, x: -2 }, {})],
    run: input => Object.fromEntries(
      Object.entries(object(JSON.parse(input))).filter(([key, value]) => key !== 'c' && typeof value === 'number' && value > 0),
    ),
  },
  debounce: {
    task: '多次快速呼叫查詢，觀察最後一次輸入何時輸出。第二個情境會在倒數結束前取消。',
    examples: [sample('連續輸入', ['蘋', '蘋果', '蘋果汁'], ['蘋果汁']), sample('結束前取消', ['蘋', '蘋果'], [])],
    run: testDebounce,
  },
  'group-items': {
    task: '以 group 分組並保留輸入順序。Map 可分開數字 1 與字串「1」。',
    examples: [
      sample('分組順序', [{ group: 'A', value: 10 }, { group: 'B', value: 20 }, { group: 'A', value: 30 }], [['A', [10, 30]], ['B', [20]]]),
      sample('兩種鍵的型別', [{ group: 1, value: '數字' }, { group: '1', value: '字串' }], [[1, ['數字']], ['1', ['字串']]]),
    ],
    run: input => {
      const groups = new Map<unknown, unknown[]>()
      for (const row of array(input)) {
        const { group, value } = object(row)
        if (!groups.has(group)) groups.set(group, [])
        groups.get(group)!.push(value)
      }
      return [...groups]
    },
  },
  'unique-by-id': {
    task: '每筆資料帶一個 ID。將同 ID 的名稱改成不同值，確認第一次出現的版本留下。',
    examples: [sample('重複 ID', [{ id: 1, name: '第一筆' }, { id: 2, name: '第二筆' }, { id: 1, name: '更新稿' }], [{ id: 1, name: '第一筆' }, { id: 2, name: '第二筆' }]), sample('空清單', [], [])],
    run: input => {
      const found = new Set()
      return array(input).filter(item => {
        const { id } = object(item)
        if (typeof id !== 'string' && typeof id !== 'number') throw new Error('每項需要一個字串或數字 ID。')
        if (found.has(id)) return false
        found.add(id)
        return true
      })
    },
  },
  'limit-tasks': {
    task: '修改等待時間與工作上限。查看峰值，以及回傳陣列是否仍按輸入順序排列。',
    examples: [sample('最多兩個並行', { limit: 2, delays: [190, 30, 100, 60, 45] }, { 峰值: 2, 依輸入順序回傳: [190, 30, 100, 60, 45] }), sample('依序處理', { limit: 1, delays: [50, 20] }, { 峰值: 1, 依輸入順序回傳: [50, 20] })],
    run: limitTasks,
  },
  'latest-search': {
    task: '同時送出較慢的舊查詢 A 和較快的新查詢 B。觀察舊回應回來後，畫面保留哪一筆。',
    examples: [{ label: '舊查詢失敗、新查詢成功', expected: 'B 的結果' }, { label: '舊查詢成功、新查詢失敗', expected: 'B 查詢失敗' }],
    run: (_, index) => latestSearch(index),
  },
}
