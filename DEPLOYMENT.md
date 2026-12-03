# Cleaning Bid Tools

Free commercial cleaning bid estimator. Sales remain disabled until the paid product, checkout and fulfillment have been verified.

## Deployment

Connect this repository to the existing Cloudflare Worker named `cleaning-bid-tools`. Production branch: main. Root: repository root. Deploy: `npx wrangler deploy`. No build command. The Wrangler configuration serves the public directory.

## Payment architecture (planned, not enabled)

Stripe-hosted Checkout in payment mode, Managed Payments enabled, a fixed server-side price ID, and verified Stripe webhook events. Fulfillment must check payment status, expected product/price and environment, handle delayed payment success, and prevent duplicate deliveries. No secrets in source control. Do not expose paid assets in a public repository or public static assets directory.

## Launch gates

- Private repository for proprietary code and paid assets.
- Deployment verification and browser tests.
- Eligible product tax category confirmed; sandbox product and price created.
- Checkout and fulfillment tests including invalid and unpaid requests.
- Accurate live product description, terms, customer support and refunds.
- Explicit launch approval, live account authorization and live secret configuration.
- No paid advertising or paid hosting without authorization.

Support: cleaningbidtools@gmail.com
