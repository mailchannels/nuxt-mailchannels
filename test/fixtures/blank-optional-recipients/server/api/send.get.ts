import { defineEventHandler, getQuery } from 'nuxt/server'
import { useMailChannels } from '../../../../../src/runtime/server/composables/mailchannels'

export default defineEventHandler(async (event) => {
  const { cc } = getQuery(event)
  const { data, error } = await useMailChannels().send({
    from: 'sender@example.com',
    to: 'recipient@example.com',
    cc: typeof cc === 'string' ? cc : undefined,
    subject: 'Test',
    text: 'Message',
  }, true)

  const rendered = data?.rendered?.[0]
  return { error, payload: rendered ? JSON.parse(rendered) : null }
})
