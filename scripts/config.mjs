import { loadEnv } from 'vite'

// Public proof of control for www.lakshyasingh.dev. The build serves it at /<key>.txt.
// A deployment can override this value when rotating the file.
const publicIndexNowKey = '4ce47b8cddb84b10885d098d1815a758'

export function config() {
  const env = loadEnv('production', process.cwd(), ['GOOGLE_SITE_VERIFICATION', 'BING_SITE_VERIFICATION', 'INDEXNOW_KEY'])
  const verification = [
    ['google-site-verification', env.GOOGLE_SITE_VERIFICATION],
    ['msvalidate.01', env.BING_SITE_VERIFICATION],
  ].filter(([, value]) => value).map(([name, value]) => {
    if (!/^[a-zA-Z0-9_-]{1,256}$/.test(value)) throw Error('Invalid public verification token for ' + name)
    return '<meta name="' + name + '" content="' + value + '">'
  }).join('\n')
  const key = env.INDEXNOW_KEY || publicIndexNowKey
  if (key && !/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw Error('Invalid IndexNow key')
  return { verification, key }
}
