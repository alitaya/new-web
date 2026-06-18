import type { IPaymentProvider } from './types'
import { ZarinpalProvider } from './zarinpal'
import { IDPayProvider } from './idpay'
import { NextPayProvider } from './nextpay'

type ProviderName = 'ZARINPAL' | 'IDPAY' | 'NEXTPAY'

let _provider: IPaymentProvider | undefined

export function getPaymentProvider(): IPaymentProvider {
  if (_provider) return _provider

  const name = (process.env.ACTIVE_PAYMENT_PROVIDER ?? 'ZARINPAL') as ProviderName

  switch (name) {
    case 'ZARINPAL':
      _provider = new ZarinpalProvider()
      break
    case 'IDPAY':
      _provider = new IDPayProvider()
      break
    case 'NEXTPAY':
      _provider = new NextPayProvider()
      break
    default:
      throw new Error(`Unknown payment provider: ${name}`)
  }

  return _provider
}
