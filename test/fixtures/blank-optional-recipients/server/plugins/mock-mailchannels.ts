import { defineNitroPlugin } from 'nitropack/runtime'

export default defineNitroPlugin(() => {
  const fetch = globalThis.fetch

  globalThis.fetch = async (input, init) => {
    if (String(input).startsWith('https://api.mailchannels.net/')) {
      return Response.json({ request_id: 'test-id', data: [init?.body] })
    }

    return fetch(input, init)
  }
})
