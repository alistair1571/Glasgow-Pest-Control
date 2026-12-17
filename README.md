# Glasgow Pest Control, glasgowpestcontrol.co

Static site. Deploys to Cloudflare Workers with `npx wrangler deploy` (see wrangler.jsonc; the Worker name is glasgow-pest-control). Add the custom domain in the Worker's Domains & Routes settings. There is no build step: the files in the repo root are the site.

## Before going live

1. Point the domain glasgowpestcontrol.co at the Worker. It is used in every canonical tag, the sitemap and schema.
2. The phone number is 07881 305352 (set as TEL and TELH at the top of the build script, used on every page).
3. The form posts to its own Formspree endpoint (https://formspree.io/f/maejdwra) with a Glasgow subject line.
4. Complete privacy and terms with the operator's legal details.
5. Once a controller signs up, add only claims you can evidence (name, insurance, accreditation, reviews).

## Design

Colours, type and button style follow the Figma reference (cream, black, tan; Paytone One and Poppins, self-hosted in /fonts under the SIL Open Font License). Tokens are at the top of style.css.
Pest icons are from game-icons.net under CC BY 3.0: keep the credit on the Terms page.

## Analytics

Tracking lives in analytics.js and loads Google Tag Manager (container GTM-TNCQKSXF, set as `GTM_CONTAINER_ID` at the top of the file). A GA4 Measurement ID in `GA4_MEASUREMENT_ID` is only used if the GTM ID is left empty.
The site pushes each event to the dataLayer with `event` set to its name, so in the container you need a GA4 configuration tag (page views) and a GA4 event tag plus a Custom Event trigger for each event below, and `site_id` as a dataLayer variable. Nothing is recorded in GA4 until those exist.
Events: phone_click, email_click, lead_form_submit, callback_request, each with site_id `glasgow_pest_control`.
The one form raises both lead_form_submit and callback_request, so mark only one of them as a key event.

## Keep accurate

Council fees and rules were checked on 16 December 2026 against https://www.glasgow.gov.uk/pestcontrol
Glasgow City Council says its rat and mouse service is free for residents; the wasp nest fee (£116.50) and its conditions can change, so re-check after each April and update the pages you change.
Private price ranges come from Checkatrade's Glasgow page (undated) and UK guides, so treat them as guides.
