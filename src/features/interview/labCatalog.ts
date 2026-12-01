import { practiceTopics } from '@/data/interviewPractice'
import { interviewLabId } from './labLinks'

export const interviewLabs = practiceTopics.flatMap(topic => topic.questions.flatMap(question => {
  const id = interviewLabId(question)
  return id ? [{ id, question, topic: topic.id }] : []
})).sort((a, b) => (a.question.writtenExam ?? 16) - (b.question.writtenExam ?? 16))

export const labGroups = [
  { title: '筆試回顧', entries: interviewLabs.filter(item => item.question.writtenExam) },
  { title: 'JavaScript 額外實作', entries: interviewLabs.filter(item => !item.question.writtenExam) },
]

export const nuxtLabCode: Record<string, string> = {
  q13: [
    '// Nuxt app/app.vue 的 <script setup>',
    "const { data: coffee } = await useFetch('/api/coffee')",
    '',
    "const { data: priced } = await useAsyncData('coffee-with-bag', async () => {",
    '  const [item, bag] = await Promise.all([',
    "    $fetch('/api/coffee'),",
    "    $fetch('/api/packaging'),",
    '  ])',
    '  return { ...item, price: item.price + bag.price }',
    '})',
  ].join('\n'),
  q14: [
    '// app/composables/useCoffeeCount.ts',
    'export function useCoffeeCount() {',
    '  const quantity = ref(0)',
    '  return { quantity, add: () => quantity.value++ }',
    '}',
    '',
    '// app/utils/subtotal.ts',
    'export function subtotal(price: number, quantity: number) {',
    '  return price * quantity',
    '}',
  ].join('\n'),
  q15: [
    '// Nuxt app/app.vue 的 <script setup>',
    "const cups = useState('coffee-cups', () => 0)",
    '',
    'onMounted(() => {',
    "  const stored = localStorage.getItem('coffee-cups')",
    "  if (stored !== null && /^\\d{1,5}$/.test(stored)) cups.value = Number(stored)",
    "  watch(cups, value => localStorage.setItem('coffee-cups', String(value)))",
    '})',
  ].join('\n'),
}
