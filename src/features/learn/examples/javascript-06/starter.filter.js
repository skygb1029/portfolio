function matches(item, term) {
  return item.name.toLowerCase().includes(term)
}

export function filterSync(rows, query) {
  const term = query.trim().toLowerCase()
  return rows.filter(item => matches(item, term))
}

export async function filterInChunks(rows, query, { signal, chunkSize = 500 } = {}) {
  if (!Number.isInteger(chunkSize) || chunkSize < 1) throw new RangeError('chunkSize 必須為正整數')
  // TODO 固定批次、讓出事件迴圈，並在完成之後回傳結果。
  signal?.throwIfAborted()
  return filterSync(rows, query)
}
