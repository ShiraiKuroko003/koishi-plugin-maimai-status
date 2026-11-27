import { Context, h, Schema } from 'koishi'
import * as path from 'path'
import * as fs from 'fs'

export const name = 'maimai-status'
export const inject = ['http']

const statusUrl = 'https://mai.chongxi.us/api/bot'
const statusTimeFormat = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

interface ProbeService {
  key: string
  name?: string
  state: string
  state_text: string
  latency: number | null
  duration_text?: string
}

interface BotStatus {
  verdict: string
  verdict_text: string
  services: ProbeService[]
  timestamp?: string
  summary?: string
  broadcast?: { msg: string } | null
}

export interface Config {
  timeout: number
}

export const Config: Schema<Config> = Schema.object({
  timeout: Schema.number().default(5000).description('若频繁出现连接超时报错，请适当提高该值，默认值为5000毫秒'),
})

function getStateIcon(state: string) {
  switch (state) {
    case 'ok': return '✅'
    case 'down': return '❌'
    case 'degraded': return '⚠️'
    case 'recovering': return '🔄'
    case 'maintenance': return '🛠️'
    default: return '❔'
  }
}

function buildStatusText(status: BotStatus) {
  const lines = [`服务器状态：${status.verdict_text}`]
  if (status.summary) lines.push(status.summary)
  if (status.broadcast?.msg) lines.push(`公告：${status.broadcast.msg}`)

  for (const service of status.services) {
    const latency = service.latency == null ? '延迟未知' : `${service.latency}ms`
    const duration = service.duration_text ? `，${service.duration_text}` : ''
    lines.push(`- ${getStateIcon(service.state)} ${service.name || service.key}（${service.state_text}，${latency}${duration}）`)
  }

  const updated = Date.parse(status.timestamp ?? '')
  lines.push(`更新时间：${Number.isFinite(updated) ? statusTimeFormat.format(updated) : '未知'}`)
  return lines.join('\n')
}

export function apply(ctx: Context, config: Config) {
  ctx.command('有网吗').action(async ({ session }) => {
    try {
      const status = await ctx.http.get<BotStatus | null>(statusUrl, { timeout: config.timeout })
      if (!status || typeof status.verdict !== 'string' || typeof status.verdict_text !== 'string'
        || !Array.isArray(status.services) || !status.services.every((service) => service
          && typeof service.key === 'string' && typeof service.state === 'string'
          && typeof service.state_text === 'string')) {
        throw new Error('API返回的数据格式不正确')
      }
      const message = buildStatusText(status)
      if (!session) return message

      const image = path.resolve(__dirname, '..', 'assets', status.verdict === 'normal' ? 'green.png' : 'gray.png')
      await session.send([h.image(fs.readFileSync(image), 'image/png'), h.text(message)])
    } catch (err) {
      ctx.logger(name).error(err)
      return '数据获取失败，请查看后台日志喵~'
    }
  })
}
