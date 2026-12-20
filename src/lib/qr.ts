import QRCode from 'qrcode'

export async function toQrSvg(value: string) {
  return QRCode.toString(value, {
    type: 'svg',
    margin: 1,
    width: 220,
    color: {
      dark: '#373938',
      light: '#f8f2e7',
    },
  })
}
