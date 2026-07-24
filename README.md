# CargoBid v2 — Working PWA MVP

This version converts the original static preview into a functional browser-based MVP using localStorage.

## Included
- Customer registration/login
- Driver registration/login
- Admin account recognition for `emmanuelmatemba011@gmail.com`
- Customer load posting
- Driver approval workflow
- $15 subscription payment submission with EcoCash reference
- Admin payment approval
- Driver bidding
- Customer offer selection
- Job status progression
- 5% commission calculation
- Driver wallet balance
- PWA service worker

## Important
This is a functional MVP prototype, not a production-secure backend. Data is stored in the browser's localStorage. For real deployment, the next step is replacing localStorage with a server/database and real authentication.

## Test flow
1. Register a customer account and post a load.
2. Register a driver account.
3. Log in as the admin email `emmanuelmatemba011@gmail.com` and approve the driver.
4. Log in as the driver and submit a $15 payment reference.
5. Log in as admin and approve the payment.
6. Driver can now bid.
7. Customer selects the driver.
8. Driver advances the job through delivery.
9. Customer confirms delivery.
10. 5% commission is deducted and driver wallet is credited.

## Deployment
Upload the contents to Netlify or another static host. The MVP works without a build step.
