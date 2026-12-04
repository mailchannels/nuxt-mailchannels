import myModule from '../../../src/module'

export default defineNuxtConfig({
  modules: [myModule],
  mailchannels: {
    cc: 'default-cc@example.com',
    bcc: 'default-bcc@example.com',
  },
})
