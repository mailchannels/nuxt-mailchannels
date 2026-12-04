import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { $fetch, setup } from '@nuxt/test-utils/e2e'

describe('module config: runtime recipient arrays', async () => {
  await setup({ rootDir: fileURLToPath(new URL('./fixtures/runtimeconfig-recipient-arrays', import.meta.url)) })

  it('replaces the default BCC list with the runtime list', async () => {
    expect(await $fetch('/api/config')).toHaveProperty('bcc', ['new-bcc@example.com'])
  })

  it('clears the default CC list when the runtime list is empty', async () => {
    expect(await $fetch('/api/config')).toHaveProperty('cc', [])
  })

  it('uses the default To list when runtime config omits it', async () => {
    expect(await $fetch('/api/config')).toHaveProperty('to', ['default-to@example.com'])
  })
})
