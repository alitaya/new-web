import type {
  IPaymentProvider,
  CreatePaymentOptions,
  CreatePaymentResult,
  VerifyPaymentOptions,
  VerifyPaymentResult,
} from './types'

const IDPAY_CREATE_URL = 'https://api.idpay.ir/v1.1/payment'
const IDPAY_VERIFY_URL = 'https://api.idpay.ir/v1.1/payment/verify'

export class IDPayProvider implements IPaymentProvider {
  readonly name = 'IDPAY'
  private apiKey: string

  constructor() {
    const key = process.env.IDPAY_API_KEY
    if (!key) throw new Error('IDPAY_API_KEY environment variable is not set')
    this.apiKey = key
  }

  async createPayment(opts: CreatePaymentOptions): Promise<CreatePaymentResult> {
    try {
      const body = {
        order_id: opts.orderId,
        amount:   opts.amount * 10,    // Tomans → Rials
        desc:     opts.description,
        callback: opts.callbackUrl,
        phone:    opts.mobile ?? '',
        mail:     opts.email ?? '',
      }

      const res = await fetch(IDPAY_CREATE_URL, {
        method:  'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-KEY':    this.apiKey,
        },
        body: JSON.stringify(body),
      })

      const data = (await res.json()) as {
        id?: string
        link?: string
        error_code?: number
        error_message?: string
      }

      if (data.id && data.link) {
        return {
          success:     true,
          authority:   data.id,
          paymentUrl:  data.link,
          rawResponse: data,
        }
      }

      return {
        success:     false,
        error:       data.error_message ?? 'IDPay: payment request failed',
        rawResponse: data,
      }
    } catch (err) {
      return { success: false, error: String(err) }
    }
  }

  async verifyPayment(opts: VerifyPaymentOptions): Promise<VerifyPaymentResult> {
    // IDPay sends status=10 for success in callback
    if (opts.status && opts.status !== '10') {
      return { success: false, error: 'Payment failed or cancelled' }
    }

    try {
      const body = {
        id:       opts.authority,
        order_id: opts.orderId ?? '',
      }

      const res = await fetch(IDPAY_VERIFY_URL, {
        method:  'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-KEY':    this.apiKey,
        },
        body: JSON.stringify(body),
      })

      const data = (await res.json()) as {
        status?: number
        track_id?: string | number
        payment?: { card_no?: string }
        error_code?: number
        error_message?: string
      }

      if (data.status === 100 || data.status === 200) {
        return {
          success:     true,
          refId:       String(data.track_id ?? ''),
          cardPan:     data.payment?.card_no,
          rawResponse: data,
        }
      }

      return {
        success:     false,
        error:       data.error_message ?? 'IDPay: verification failed',
        rawResponse: data,
      }
    } catch (err) {
      return { success: false, error: String(err) }
    }
  }
}
