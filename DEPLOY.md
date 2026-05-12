# Deploying carbinx.com

## 1. AWS SES (contact form)

The `/api/contact` route uses AWS SESv2. In dev, if no AWS credentials are
present, it logs the email to the server console — so you can develop without
provisioning anything.

To make the form actually send mail, do this in AWS:

1. **Verify a sender identity** in SES → *Verified identities*. Easiest: verify
   the `carbinx.com` domain (adds DKIM CNAMEs to your DNS). Until then, you can
   verify just `support@carbinx.com` for testing.
2. **Request production access** in SES → *Account dashboard* → *Request
   production access*. New SES accounts start in sandbox mode (only verified
   recipients can receive mail). This usually clears in a few hours.
3. **Create an IAM user** with this minimal policy:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Effect": "Allow",
       "Action": ["ses:SendEmail"],
       "Resource": "arn:aws:ses:us-east-1:<account-id>:identity/carbinx.com"
     }]
   }
   ```
4. **Generate access keys** for that user and stash them. You'll paste them
   into Amplify's environment variables panel.

## 2. Deploy to AWS Amplify

1. Push this repo to GitHub (or CodeCommit).
2. AWS Console → **Amplify** → *New app* → *Host web app* → connect the repo.
3. Amplify auto-detects Next.js and finds `amplify.yml` in the repo root.
4. **Environment variables** — click *Advanced settings* and add:
   - `NEXT_PUBLIC_SHOP_URL` = `https://cleano2.ca` (or the Shopify URL when ready)
   - `CONTACT_TO_EMAIL` = `support@carbinx.com`
   - `CONTACT_FROM_EMAIL` = `support@carbinx.com`
   - `AWS_REGION` = `us-east-1`
   - `AWS_ACCESS_KEY_ID` = *(from step 4 above)*
   - `AWS_SECRET_ACCESS_KEY` = *(from step 4 above)*
5. Save and deploy. First build takes ~3–4 minutes.
6. **Custom domain** — Amplify → *Domain management* → add `carbinx.com`.
   Point your DNS at the Amplify CloudFront distribution (Amplify gives you
   the exact records to add).

## 3. Switching the live data feed to a real unit

When the field unit comes online, edit `src/lib/unit-metrics.ts` —
`getUnitMetrics()` is the single seam. Point it at your telemetry endpoint and
every page using the widget updates automatically.
