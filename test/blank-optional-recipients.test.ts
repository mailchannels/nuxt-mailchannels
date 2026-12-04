import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { $fetch, setup } from '@nuxt/test-utils/e2e'

describe('blank optional recipient settings', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/blank-optional-recipients', import.meta.url)),
    env: {
      NUXT_MAILCHANNELS_API_KEY: 'test-api-key',
      NUXT_MAILCHANNELS_CC: '',
      NUXT_MAILCHANNELS_BCC: ' ',
    },
  })

  it('omits configured CC and BCC when their environment variables are blank', async () => {
    const result = await $fetch('/api/send')

    expect(result).toHaveProperty('error', null)
    expect(result).toHaveProperty('payload.personalizations', [{ to: [{ email: 'recipient@example.com' }] }])
  })

  it('uses an explicit CC recipient when the configured CC is blank', async () => {
    const result = await $fetch('/api/send', { query: { cc: 'override@example.com' } })

    expect(result).toHaveProperty('error', null)
    expect(result).toHaveProperty('payload.personalizations', [
      { to: [{ email: 'recipient@example.com' }], cc: [{ email: 'override@example.com' }] },
    ])
  })
})
