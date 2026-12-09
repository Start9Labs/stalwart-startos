import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'stalwart',
  title: 'Stalwart',
  license: 'AGPL-3.0',
  packageRepo: 'https://github.com/Start9Labs/stalwart-startos',
  upstreamRepo: 'https://github.com/stalwartlabs/stalwart',
  marketingUrl: 'https://stalw.art',
  donationUrl: 'https://opencollective.com/stalwart',
  description: { short, long },
  volumes: ['main'],
  images: {
    stalwart: {
      source: {
        dockerBuild: {
          buildArgs: {
            IMAGE: 'stalwartlabs/stalwart:v1.2.4',
            WEBUI_VERSION: 'v2.2.0',
            WEBUI_SHA256:
              '444ca1edf67ac984ac207d52457bcb84c7f1746e9871058e1a71771aa01ce010',
          },
        },
      },
      arch: ['x86_64', 'aarch64'],
    },
    migrate: {
      source: {
        dockerBuild: {
          dockerfile: 'migrate.Dockerfile',
          buildArgs: { IMAGE: 'stalwartlabs/stalwart-migrate:1.0.1' },
        },
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
