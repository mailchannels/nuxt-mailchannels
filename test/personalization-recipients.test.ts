import { afterEach, describe, expect, it, vi } from 'vitest'
import { useMailChannels } from '../src/runtime/server/composables/mailchannels'

vi.mock('nuxt/server', () => ({
  useRuntimeConfig: () => ({
    mailchannels: {
      apiKey: 'test-api-key',
      cc: 'Default CC <cc@example.com>',
      bcc: [{ email: 'bcc@example.com', name: 'Default BCC' }],
    },
  }),
}))

describe('useMailChannels personalization recipients', () => {
  afterEach(() => vi.unstubAllGlobals())

  it.each([
    { method: 'send', path: '/tx/v1/send' },
    { method: 'queue', path: '/tx/v1/send-async' },
  ] as const)('$method applies CC and BCC defaults and preserves per-group overrides', async ({ method, path }) => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ request_id: 'test-id' }, { status: 202 }))
    vi.stubGlobal('fetch', fetchMock)

    const { error } = await useMailChannels()[method]({
      from: 'sender@example.com',
      subject: 'Test',
      text: 'Message',
      personalizations: [
        { to: 'first@example.com' },
        { to: 'second@example.com', cc: 'custom-cc@example.com', subject: 'Custom subject' },
        { to: 'third@example.com', cc: [], bcc: 'custom-bcc@example.com' },
        { to: 'fourth@example.com', bcc: [] },
      ],
    })

    expect(error).toBeNull()
    expect(fetchMock).toHaveBeenCalledOnce()

    const [url, request] = fetchMock.mock.calls[0]!
    expect(new URL(String(url)).pathname).toBe(path)
    expect(JSON.parse(String(request?.body))).toHaveProperty('personalizations', [
      {
        to: [{ email: 'first@example.com' }],
        cc: [{ email: 'cc@example.com', name: 'Default CC' }],
        bcc: [{ email: 'bcc@example.com', name: 'Default BCC' }],
      },
      {
        to: [{ email: 'second@example.com' }],
        cc: [{ email: 'custom-cc@example.com' }],
        bcc: [{ email: 'bcc@example.com', name: 'Default BCC' }],
        subject: 'Custom subject',
      },
      {
        to: [{ email: 'third@example.com' }],
        bcc: [{ email: 'custom-bcc@example.com' }],
      },
      {
        to: [{ email: 'fourth@example.com' }],
        cc: [{ email: 'cc@example.com', name: 'Default CC' }],
      },
    ])
  })
})
