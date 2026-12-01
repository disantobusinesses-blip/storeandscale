# Store & Scale website

Next.js 15 + Tailwind 4. Animated sections use 21st.dev components (credited at the top of each file in src/components/ui).

## Run locally
npm install
npm run dev

## Deploy
Import this repo into Vercel (framework: Next.js). Then add these environment variables:
- RESEND_API_KEY: from resend.com, with storeandscale.com verified as a sending domain
- QUOTE_FROM (optional): defaults to "Store & Scale <quotes@storeandscale.com>"

Until RESEND_API_KEY is set, the quote form tells visitors to email hello@storeandscale.com instead.
