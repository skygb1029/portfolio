export const iboxpostFlow = [
  { title: '會員登入', owner: '前端與身分服務', detail: '前端引導會員登入，由第三方身分服務完成 OAuth 驗證。' },
  { title: '填寫寄件資料', owner: '前端', detail: '管理地址相依欄位，提示缺漏，將有效選擇送到後端。' },
  { title: '確認費用與建單', owner: '後端與介接服務', detail: '核對交易規則，回傳訂單識別與狀態供畫面顯示。' },
  { title: '查詢包裹', owner: '物流服務與前端', detail: '取得物流狀態後，依寄件編號顯示查詢結果。' },
] as const

export const iboxpostWalkthrough = [
  { action: '先按「新增寄件單」，留空收件人與行政區。', result: '表單提示缺漏，鍵盤焦點移到第一個錯誤欄位。' },
  { action: '填入「展示收件人」，選臺北市大安區，再把縣市改成新北市。', result: '行政區清空，收件人資料保留。' },
  { action: '重選板橋區後送出，再用自動帶入的編號查詢。', result: '畫面顯示同一張模擬寄件單，地址為新北市板橋區，狀態為「待寄件」。' },
] as const
