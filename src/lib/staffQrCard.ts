import QRCode from 'qrcode'
import type { StaffMember } from '../data/staffRoster'
import { referralUrlFor } from '../data/staffRoster'

const CARD_WIDTH = 1080
const CARD_HEIGHT = 1620

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(' ')
  let line = ''
  let cursor = y
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cursor)
      line = word
      cursor += lineHeight
    } else {
      line = test
    }
  }
  if (line) ctx.fillText(line, x, cursor)
  return cursor
}

export async function renderStaffQrCanvas(member: StaffMember) {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_WIDTH
  canvas.height = CARD_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not available')

  ctx.fillStyle = '#faf8f5'
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)

  ctx.fillStyle = '#1e1d1b'
  ctx.fillRect(0, 0, CARD_WIDTH, 220)
  ctx.fillStyle = '#a3492f'
  ctx.fillRect(0, 220, CARD_WIDTH, 16)

  ctx.fillStyle = '#e5c287'
  ctx.font = '600 28px "Josefin Sans", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('417 NORTH MAIN STREET  ·  AUSTIN, MN', CARD_WIDTH / 2, 78)

  ctx.fillStyle = '#faf8f5'
  ctx.font = '700 64px "Playfair Display", serif'
  ctx.fillText('Empowering Beauty', CARD_WIDTH / 2, 160)

  ctx.fillStyle = '#2b2825'
  ctx.font = '700 72px "Playfair Display", serif'
  ctx.fillText(member.name, CARD_WIDTH / 2, 340)

  ctx.fillStyle = '#a3492f'
  ctx.font = '600 28px "Josefin Sans", sans-serif'
  ctx.fillText(member.location.toUpperCase(), CARD_WIDTH / 2, 400)

  ctx.fillStyle = '#6f7e78'
  ctx.font = '400 28px "Open Sans", sans-serif'
  wrapText(ctx, member.role, CARD_WIDTH / 2, 450, 860, 36)

  const qrCanvas = document.createElement('canvas')
  await QRCode.toCanvas(qrCanvas, referralUrlFor(member.slug), {
    width: 720,
    margin: 2,
    color: { dark: '#1e1d1b', light: '#faf8f5' },
    errorCorrectionLevel: 'M',
  })
  const qrX = (CARD_WIDTH - 720) / 2
  ctx.fillStyle = '#efe9e0'
  ctx.fillRect(qrX - 24, 500, 768, 768)
  ctx.drawImage(qrCanvas, qrX, 524, 720, 720)

  ctx.fillStyle = '#4a2e1f'
  ctx.font = '700 40px "Playfair Display", serif'
  ctx.fillText('Scan to Explore Services & Book', CARD_WIDTH / 2, 1360)

  ctx.fillStyle = '#6f7e78'
  ctx.font = '400 24px "Open Sans", sans-serif'
  wrapText(ctx, referralUrlFor(member.slug), CARD_WIDTH / 2, 1430, 900, 32)

  ctx.fillStyle = '#1e1d1b'
  ctx.fillRect(0, 1540, CARD_WIDTH, 80)
  ctx.fillStyle = '#e5c287'
  ctx.font = '600 22px "Josefin Sans", sans-serif'
  ctx.fillText('THE MOD MEDSPA  ·  THE STYLE LOUNGE SALON', CARD_WIDTH / 2, 1590)

  return canvas
}

export async function downloadStaffQrCard(member: StaffMember) {
  const canvas = await renderStaffQrCanvas(member)
  const link = document.createElement('a')
  link.download = `empowering-beauty-${member.slug}-qr-card.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

export async function qrDataUrl(value: string, size = 280) {
  return QRCode.toDataURL(value, {
    width: size,
    margin: 1,
    color: { dark: '#1e1d1b', light: '#faf8f5' },
    errorCorrectionLevel: 'M',
  })
}
