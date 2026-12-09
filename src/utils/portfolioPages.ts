export function pageNumber(raw:unknown, total:number) {
  const parsed=typeof raw==='string' && /^\d+$/.test(raw) ? Number(raw) : 1
  return Math.max(1, Math.min(Math.max(1, total), parsed || 1))
}

export function pageWindow(current:number,total:number) {
  const first=Math.max(1,Math.min(current-2,total-4))
  return Array.from({length:Math.min(5,total)},(_,i)=>first+i)
}
