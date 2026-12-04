import myModule from '../../../src/module'

export default {
  modules: [myModule],
  runtimeConfig: {
    mailchannels: {
      bcc: ['new-bcc@example.com'],
      cc: [],
    },
  },
  mailchannels: {
    bcc: ['default-bcc@example.com'],
    cc: ['default-cc@example.com'],
    to: ['default-to@example.com'],
  },
}
