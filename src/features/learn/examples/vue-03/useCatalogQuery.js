import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useCatalogQuery() {
  const route = useRoute()
  const router = useRouter()
  const category = computed(() => route.query.category === 'desk' ? 'desk' : 'all')
  function setCategory(value) {
    return router.push({ path: route.path, query: value === 'desk' ? { category: 'desk' } : {} })
  }
  return { route, category, setCategory }
}
