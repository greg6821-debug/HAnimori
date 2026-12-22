import { describe, it, expect } from 'vitest'
import { validateStreamUrl, streamHost } from '@/utils/stream-validation'

describe('validateStreamUrl', () => {
  it('accepts kodik-cdn https', () => {
    expect(validateStreamUrl('https://s123.kodik-cdn.com/path/to/stream.m3u8').valid).toBe(true)
  })

  it('accepts solodcdn https', () => {
    expect(validateStreamUrl('https://cdn456.solodcdn.com/path/video.mp4').valid).toBe(true)
  })

  it('accepts anilibria.top https', () => {
    expect(validateStreamUrl('https://anilibria.top/videos/ts/123/720.mp4/index.m3u8').valid).toBe(
      true,
    )
  })

  it('accepts anilibria subdomain', () => {
    expect(validateStreamUrl('https://cache.anilibria.top/videos/720.m3u8').valid).toBe(true)
  })

  it('accepts the AniLiberty HLS CDN over HTTPS', () => {
    expect(validateStreamUrl('https://cache.libria.fun/videos/media/ts/123/1/720/index.m3u8')).toEqual({
      valid: true,
    })
  })

  it('rejects http for AniLiberty streams', () => {
    expect(validateStreamUrl('http://cache.libria.fun/stream.m3u8').valid).toBe(false)
  })

  it('accepts animethemes subdomain', () => {
    expect(validateStreamUrl('https://v.animethemes.moe/Anime-OP1.webm').valid).toBe(true)
  })

  it('rejects http', () => {
    const result = validateStreamUrl('http://s123.kodik-cdn.com/stream.m3u8')
    expect(result.valid).toBe(false)
    expect(result.reason).toContain('https')
  })

  it('accepts any https host (fork pose: https://** before the merge)', () => {
    for (const url of [
      'https://example.net/stream.m3u8',
      'https://deep.sub.example.io/video.mp4',
      'https://some-new-mirror.xyz/files/ep01.mp4',
    ]) {
      expect(validateStreamUrl(url)).toEqual({ valid: true })
    }
  })

  it('any host but not any URL: scheme, port and userinfo still rejected', () => {
    for (const url of [
      'http://example.net/stream.m3u8',
      'https://example.net:8443/stream.m3u8',
      'https://user:pass@example.net/stream.m3u8',
    ]) {
      expect(validateStreamUrl(url).valid).toBe(false)
    }
  })

  it('rejects userinfo', () => {
    const result = validateStreamUrl('https://user:pass@s123.kodik-cdn.com/stream.m3u8')
    expect(result.valid).toBe(false)
    expect(result.reason).toContain('Логин/пароль')
  })

  it('rejects explicit port', () => {
    const result = validateStreamUrl('https://s123.kodik-cdn.com:8443/stream.m3u8')
    expect(result.valid).toBe(false)
    expect(result.reason).toContain('порт')
  })

  it('rejects data: scheme', () => {
    expect(validateStreamUrl('data:text/plain,hello').valid).toBe(false)
  })

  it('rejects javascript: scheme', () => {
    expect(validateStreamUrl('javascript:alert(1)').valid).toBe(false)
  })

  it('rejects file: scheme', () => {
    expect(validateStreamUrl('file:///path/to/video.mp4').valid).toBe(false)
  })

  it('rejects blob: scheme', () => {
    expect(validateStreamUrl('blob:http://localhost/abc-123').valid).toBe(false)
  })

  it('rejects too long URL', () => {
    const long = 'https://s123.kodik-cdn.com/' + 'x'.repeat(4100)
    const result = validateStreamUrl(long)
    expect(result.valid).toBe(false)
    expect(result.reason).toContain('слишком длинный')
  })

  it('rejects CR/LF', () => {
    const result = validateStreamUrl('https://s123.kodik-cdn.com/\r\nX-Header: evil')
    expect(result.valid).toBe(false)
    expect(result.reason).toContain('Управляющие символы')
  })

  it('accepts hentasis mirrors and their CDN subdomains', () => {
    for (const url of [
      'https://hentasis.me/hentasis2025/01.mp4',
      'https://v6.hentasis.me/videos/01.m3u8',
      'https://hentasis.top/hentasis2025/043/a.mp4',
      'https://s42.hentasis.top/hentasis2025/043/a.mp4',
      'https://hentasis1.top/hentasis2025/052/b.mp4',
      'https://svt05.hentasis1.top/hentasis2025/052/b.mp4',
      'https://v5.hentasis5.top/hentasis2025/051/c.mp4',
      'https://s5.hentasis.top/hentasis2025/051/c.mp4',
      'https://zapt.hentasis1.top/hentai/062/d.mp4',
      'https://hentasis7.top/hentasis2025/07/e.mp4',
    ]) {
      expect(validateStreamUrl(url)).toEqual({ valid: true })
    }
  })
})

describe('streamHost', () => {
  it('extracts hostname from valid URL', () => {
    expect(streamHost('https://s123.kodik-cdn.com/path/file.m3u8')).toBe('s123.kodik-cdn.com')
  })

  it('returns ? for invalid URL', () => {
    expect(streamHost('not a url')).toBe('?')
  })
})
