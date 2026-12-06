# Store & Scale website

Next.js 15 + Tailwind 4. Animated sections use 21st.dev components (credited at the top of each file in src/components/ui).

## Run locally
npm install
npm run dev

## Deploy
Import this repo into Vercel (framework: Next.js). Then add these environment variables:
- SMTP_HOST: smtp.gmail.com
- SMTP_PORT: 465
- SMTP_USER: hello@storeandscale.com
- SMTP_PASS: a Google app password for that account (not the normal password)
- SMTP_FROM (optional): defaults to "Store & Scale <SMTP_USER>"
- QUOTE_TO (optional): defaults to hello@storeandscale.com

Until the SMTP vars are set, the quote form tells visitors to email hello@storeandscale.com instead.
