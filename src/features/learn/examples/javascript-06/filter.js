function matches(item, term) {
  return item.name.toLowerCase().includes(term)
}

export function filterSync(rows, query) {
  const term = query.trim().toLowerCase()
  return rows.filter(item => matches(item, term))
}

export async function filterInChunks(rows, query, { signal, chunkSize = 500 } = {}) {
  if (!Number.isInteger(chunkSize) || chunkSize < 1) throw new RangeError('chunkSize 必須為正整數')
  const term = query.trim().toLowerCase()
  const result = []
  for (let offset = 0; offset < rows.length; offset += chunkSize) {
    signal?.throwIfAborted()
    for (const item of rows.slice(offset, offset + chunkSize)) {
      if (matches(item, term)) result.push(item)
    }
    if (offset + chunkSize < rows.length) await new Promise(done => setTimeout(done, 0))
  }
  signal?.throwIfAborted()
  return result
}
