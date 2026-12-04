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
            IMAGE: 'stalwartlabs/stalwart:v1.2.3',
            WEBUI_VERSION: 'v2.1.3',
            WEBUI_SHA256:
              'e2ec83efb347632a8309fbba5e399a9fd6837f233c699f7e7cd2e09300cdc574',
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
