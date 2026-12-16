# Glasgow Pest Control, glasgowpestcontrol.co.uk

Static site. Deploys to Cloudflare Workers with `npx wrangler deploy` (see wrangler.jsonc; the Worker name is glasgow-pest-control). Add the custom domain in the Worker's Domains & Routes settings. There is no build step: the files in the repo root are the site.

## Before going live

1. Confirm you own glasgowpestcontrol.co.uk. It is a placeholder used in every canonical tag, the sitemap and schema.
2. Replace the placeholder phone number (an Ofcom fictional number). From the repo root:
   `grep -rl "496" --include=*.html . | xargs sed -i 's/0141 496 0123/YOUR NUMBER/g; s/+441414960123/+44XXXXXXXXXX/g'`
3. The form posts to the same Formspree endpoint as the Derby site (https://formspree.io/f/mbglyajq), with a Glasgow subject line. Create a separate form if you want the leads split.
4. Complete privacy and terms with the operator's legal details.
5. Once a controller signs up, add only claims you can evidence (name, insurance, accreditation, reviews).

## Design

Colours, type and button style follow the Figma reference (cream, black, tan; Paytone One and Poppins, self-hosted in /fonts under the SIL Open Font License). Tokens are at the top of style.css.
Pest icons are from game-icons.net under CC BY 3.0: keep the credit on the Terms page.

## Analytics

GA4 and lead tracking live in analytics.js. Paste the Measurement ID into `GA4_MEASUREMENT_ID` at the top of that file; until then nothing loads.
Events: phone_click, email_click, lead_form_submit, callback_request, each with site_id `glasgow_pest_control`.
The one form raises both lead_form_submit and callback_request, so mark only one of them as a key event.

## Keep accurate

Council fees and rules were checked on 16 December 2026 against https://www.glasgow.gov.uk/pestcontrol
Glasgow City Council says its rat and mouse service is free for residents; the wasp nest fee (£116.50) and its conditions can change, so re-check after each April and update the pages you change.
Private price ranges come from Checkatrade's Glasgow page (undated) and UK guides, so treat them as guides.
