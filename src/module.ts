import { defineNuxtModule, createResolver, addServerImportsDir } from '@nuxt/kit'
import { createDefu } from 'defu'
import type { ModuleOptions, NuxtMailChannelsOptions } from './types'

export type { ModuleOptions, NuxtMailChannelsOptions }

const mergeRuntimeConfig = createDefu((defaults, key, value) => {
  if (Array.isArray(value) && Array.isArray(defaults[key])) {
    defaults[key] = value
    return true
  }
})

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'mailchannels',
    configKey: 'mailchannels',
    compatibility: {
      nuxt: '>=4.6.0',
    },
  },
  defaults: {
    bcc: { name: '', email: '' },
    cc: { name: '', email: '' },
    from: { name: '', email: '' },
    to: { name: '', email: '' },
  },
  setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)
    addServerImportsDir(resolve('./runtime/server/composables'))

    const runtimeConfig = nuxt.options.runtimeConfig
    runtimeConfig.mailchannels = mergeRuntimeConfig(runtimeConfig.mailchannels, {
      apiKey: '',
      // MailChannels DKIM
      dkim: {
        domain: '',
        privateKey: '',
        selector: '',
      },
      // MailChannels defaults
      bcc: options.bcc,
      cc: options.cc,
      from: options.from,
      to: options.to,
    })
  },
})
