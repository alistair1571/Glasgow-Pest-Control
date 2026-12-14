# Luton Pest Control, lutonpestcontrol.co.uk

Static site, same layout as the Derby repo. Deploys to Cloudflare Workers with `wrangler deploy` (see wrangler.jsonc). Add the custom domain in the Worker's Domains & Routes settings.

## Before going live

1. Confirm you own lutonpestcontrol.co.uk. It is used in every canonical tag, the sitemap and schema.
2. Replace the placeholder phone number (an Ofcom fictional number). From the repo root:
   `grep -rl "960" --include=*.html . | xargs sed -i 's/01632 960 123/YOUR NUMBER/g; s/+441632960123/+44XXXXXXXXXX/g'`
3. The form posts to the same Formspree endpoint as Derby (https://formspree.io/f/mbglyajq), with a Luton subject line. Create a separate form if you want the leads split.
4. Complete privacy and terms with the operator's legal details.
5. Once a controller signs up, add only claims you can evidence (name, insurance, accreditation, reviews).

## Design

Colours, type and button style follow the Figma reference (cream, black, tan; Paytone One and Poppins, self-hosted in /fonts under the SIL Open Font License). Tokens are at the top of style.css.
Pest icons are from game-icons.net under CC BY 3.0: keep the credit on the Terms page.

## Analytics

GA4 and lead tracking live in analytics.js. Paste the Measurement ID into `GA4_MEASUREMENT_ID` at the top of that file; until then nothing loads.
Events: phone_click, email_click, lead_form_submit, callback_request, each with site_id `luton_pest_control`.
The one form raises both lead_form_submit and callback_request, so mark only one of them as a key event.

## Keep accurate

The council wait claim (a few weeks, December 2026) rests on a phone call to the council. Note the date you rang and what you were told. Re-check monthly: edit WAIT and WAITED on every page that carries it, or remove it once the wait is short.

Council fees and rules were checked on 13 December 2026 against https://www.luton.gov.uk/community-environment/your-environment/pest-control/our-fees
Re-check after each April, and update the dates on the pages you change.
