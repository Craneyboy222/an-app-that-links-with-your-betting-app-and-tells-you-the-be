import Stripe from 'stripe';

class PaymentService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2020-08-27' });
  }

  async createCustomer(email: string): Promise<Stripe.Customer> {
    return this.stripe.customers.create({ email });
  }

  async createSubscription(customerId: string, priceId: string): Promise<Stripe.Subscription> {
    return this.stripe.subscriptions.create({ customer: customerId, items: [{ price: priceId }] });
  }

  async handleWebhook(requestBody: Buffer, signature: string | undefined): void {
    try {
      const event = this.stripe.webhooks.constructEvent(requestBody, signature!, process.env.STRIPE_WEBHOOK_SECRET!);
      console.log('Webhook event:', event);
    } catch (error) {
      console.error('Error handling webhook:', error);
      throw new Error('Webhook signature verification failed');
    }
  }
}

export const paymentService = new PaymentService();