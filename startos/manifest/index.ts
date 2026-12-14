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
            IMAGE: 'stalwartlabs/stalwart:v1.3.0',
            WEBUI_VERSION: 'v2.3.0',
            WEBUI_SHA256:
              '1a9ea0607c6124d70b11db1783df87ea459b7dd6a5ef68d2b0a0cee868978a31',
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
