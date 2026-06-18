export interface CreatePaymentOptions {
  amount: number          // in Tomans (× 10 = Rials for some providers)
  orderId: string
  description: string
  callbackUrl: string
  mobile?: string
  email?: string
}

export interface CreatePaymentResult {
  success: boolean
  authority?: string      // provider-specific payment token / authority
  paymentUrl?: string     // redirect user here
  error?: string
  rawResponse?: unknown
}

export interface VerifyPaymentOptions {
  authority: string
  amount: number
  orderId?: string
  status?: string         // provider-specific status param from callback
}

export interface VerifyPaymentResult {
  success: boolean
  refId?: string          // reference / tracking code
  cardPan?: string
  error?: string
  rawResponse?: unknown
}

export interface IPaymentProvider {
  name: string
  createPayment(opts: CreatePaymentOptions): Promise<CreatePaymentResult>
  verifyPayment(opts: VerifyPaymentOptions): Promise<VerifyPaymentResult>
}
