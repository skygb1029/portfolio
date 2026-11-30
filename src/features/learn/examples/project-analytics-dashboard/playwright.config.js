import { defineConfig } from '@playwright/test'

const port = Number(process.env.ACADEMY_TEST_PORT ?? '4181')
const baseURL = 'http://127.0.0.1:' + port
const executablePath = process.env.ACADEMY_CHROME || undefined

export default defineConfig({
  testMatch: '**/*.spec.js',
  use: { baseURL, launchOptions: { executablePath } },
  webServer: {
    command: 'pnpm build && pnpm exec vite preview --host 127.0.0.1 --port ' + port + ' --strictPort',
    url: baseURL,
    timeout: 60000,
  },
})
