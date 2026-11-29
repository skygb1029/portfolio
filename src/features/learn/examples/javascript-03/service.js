export async function loadSample(fail) {
  await new Promise(resolve => setTimeout(resolve, 350))
  if (fail) throw Error('模擬服務無法使用')
  return ['工作桌燈', '陶瓷咖啡杯', '麻布工具袋']
}
