# Restore the home status section and switch to on-arrival payment

## User-facing changes
- Restore the previous home-page strip with live “We’re open” status and the Proudly South African logo.
- Replace online payment with Cash and Card (swipe/tap); both use the same confirmation flow and are paid at delivery or collection.
- Remove the Yoco setup panel and update customer-facing payment descriptions to match the paused online payments.

## Technical details
- Reuse the public, session-free restaurant-status hook and the existing cash confirmation function; do not add a Yoco checkout path or database migration.
- Update the payment selector, order confirmation and payment labels, dashboard settings, and relevant About/Privacy copy.
- Add a focused test confirming both on-arrival choices share the existing confirmation action.
