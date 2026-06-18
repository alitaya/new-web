import type {
  IPaymentProvider,
  CreatePaymentOptions,
  CreatePaymentResult,
  VerifyPaymentOptions,
  VerifyPaymentResult,
} from './types'

const NEXTPAY_CREATE_URL = 'https://nextpay.org/nx/gateway/token'
const NEXTPAY_VERIFY_URL = 'https://nextpay.org/nx/gateway/verify'
const NEXTPAY_STARTPAY   = 'https://nextpay.org/nx/gateway/payment/'

export class NextPayProvider implements IPaymentProvider {
  readonly name = 'NEXTPAY'
  private apiKey: string

  constructor() {
    const key = process.env.NEXTPAY_API_KEY
    if (!key) throw new Error('NEXTPAY_API_KEY environment variable is not set')
    this.apiKey = key
  }

  async createPayment(opts: CreatePaymentOptions): Promise<CreatePaymentResult> {
    try {
      const params = new URLSearchParams({
        api_key:      this.apiKey,
        order_id:     opts.orderId,
        amount:       String(opts.amount),   // NextPay uses Tomans natively
        callback_uri: opts.callbackUrl,
        customer_phone: opts.mobile ?? '',
      })

      const res = await fetch(NEXTPAY_CREATE_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body:    params.toString(),
      })

      const data = (await res.json()) as {
        code?: number
        trans_id?: string
      }

      if (data.code === -1 && data.trans_id) {
        return {
          success:     true,
          authority:   data.trans_id,
          paymentUrl:  `${NEXTPAY_STARTPAY}${data.trans_id}`,
          rawResponse: data,
        }
      }

      return { success: false, error: `NextPay: code ${data.code ?? 'unknown'}`, rawResponse: data }
    } catch (err) {
      return { success: false, error: String(err) }
    }
  }

  async verifyPayment(opts: VerifyPaymentOptions): Promise<VerifyPaymentResult> {
    try {
      const params = new URLSearchParams({
        api_key:  this.apiKey,
        trans_id: opts.authority,
        amount:   String(opts.amount),
      })

      const res = await fetch(NEXTPAY_VERIFY_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body:    params.toString(),
      })

      const data = (await res.json()) as {
        code?: number
        Shaparak_Ref_Id?: string
        card_holder?: string
      }

      if (data.code === 0) {
        return {
          success:     true,
          refId:       data.Shaparak_Ref_Id,
          cardPan:     data.card_holder,
          rawResponse: data,
        }
      }

      return { success: false, error: `NextPay: code ${data.code ?? 'unknown'}`, rawResponse: data }
    } catch (err) {
      return { success: false, error: String(err) }
    }
  }
}
