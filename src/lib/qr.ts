import QRCode from 'qrcode'

export async function toQrSvg(value: string) {
  return QRCode.toString(value, {
    type: 'svg',
    margin: 1,
    width: 220,
    color: {
      dark: '#1e1d1b',
      light: '#faf8f5',
    },
  })
}
