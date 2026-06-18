import type {
  IPaymentProvider,
  CreatePaymentOptions,
  CreatePaymentResult,
  VerifyPaymentOptions,
  VerifyPaymentResult,
} from './types'

const ZARINPAL_REQUEST_URL = 'https://api.zarinpal.com/pg/v4/payment/request.json'
const ZARINPAL_VERIFY_URL  = 'https://api.zarinpal.com/pg/v4/payment/verify.json'
const ZARINPAL_STARTPAY    = 'https://www.zarinpal.com/pg/StartPay/'

export class ZarinpalProvider implements IPaymentProvider {
  readonly name = 'ZARINPAL'
  private merchant: string

  constructor() {
    const key = process.env.ZARINPAL_MERCHANT
    if (!key) throw new Error('ZARINPAL_MERCHANT environment variable is not set')
    this.merchant = key
  }

  async createPayment(opts: CreatePaymentOptions): Promise<CreatePaymentResult> {
    try {
      const body = {
        merchant_id:  this.merchant,
        amount:       opts.amount * 10,   // Tomans → Rials
        description:  opts.description,
        callback_url: opts.callbackUrl,
        metadata: {
          order_id: opts.orderId,
          mobile:   opts.mobile ?? '',
          email:    opts.email ?? '',
        },
      }

      const res = await fetch(ZARINPAL_REQUEST_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(body),
      })

      const data = (await res.json()) as {
        data?: { code: number; authority: string; fee: number }
        errors?: unknown
      }

      if (data?.data?.code === 100 && data.data.authority) {
        return {
          success:     true,
          authority:   data.data.authority,
          paymentUrl:  `${ZARINPAL_STARTPAY}${data.data.authority}`,
          rawResponse: data,
        }
      }

      return { success: false, error: 'ZarinPal: payment request failed', rawResponse: data }
    } catch (err) {
      return { success: false, error: String(err) }
    }
  }

  async verifyPayment(opts: VerifyPaymentOptions): Promise<VerifyPaymentResult> {
    // ZarinPal sends Status=OK in callback; anything else = cancelled
    if (opts.status && opts.status !== 'OK') {
      return { success: false, error: 'Payment cancelled by user' }
    }

    try {
      const body = {
        merchant_id: this.merchant,
        amount:      opts.amount * 10,
        authority:   opts.authority,
      }

      const res = await fetch(ZARINPAL_VERIFY_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(body),
      })

      const data = (await res.json()) as {
        data?: { code: number; ref_id: number; card_pan: string }
        errors?: unknown
      }

      if (data?.data?.code === 100 || data?.data?.code === 101) {
        return {
          success:     true,
          refId:       String(data.data.ref_id),
          cardPan:     data.data.card_pan,
          rawResponse: data,
        }
      }

      return { success: false, error: 'ZarinPal: verification failed', rawResponse: data }
    } catch (err) {
      return { success: false, error: String(err) }
    }
  }
}
