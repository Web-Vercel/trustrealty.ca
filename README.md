# Trust Realty

Independent Vite/React website for Kenny Lu, RE/MAX City Realty.

## Local development

`npm install && npm run dev`

## Contact form

The contact form sends JSON to `https://api.web3forms.com/submit`. It uses the owner-provided public Web3Forms access key in `src/services/contactService.js`; the recipient inbox is bound to that key in Web3Forms. No Vercel environment variables or email passwords are needed. `VITE_CONTACT_ENDPOINT` is no longer used.

The form stays on the Contact page, reports success only after Web3Forms accepts the request, and retains the visitor's input if submission fails. A honeypot and submission timeout are included. Feedback is available in English, Simplified Chinese and Traditional Chinese.

After deployment, submit one inquiry and verify delivery to `kennylu.realtor@gmail.com` (including spam). Mocked tests confirm submission behavior but cannot establish key activation, provider availability or inbox delivery.

Run `node tests/contactService.test.mjs` for submission checks without sending real email.

## Current Listings

The catalogue is at `/listings` and individual listings use `/listings/<slug>`. Existing residential project pages are available at `/residential`.

### Preview a draft

Run `npm ci`, then run `VITE_PREVIEW_LISTING_DRAFTS=true npm run dev` on a trusted local machine. Open `/listings` on the Vite URL printed in the terminal. Keep the development server private. The draft form uses the existing Web3Forms endpoint and a real submission can send email. Automated checks should intercept the request.

### Add or publish a listing

1. Add a new record to `src/data/listings/drafts/index.js` on a private branch. Include `id`, `slug`, `title`, `categories`, `location`, `price`, and `shortDescription`. Set a unique reference and lowercase, URL-safe slug. Populate the categories using `Residential`, `Commercial`, and/or `Business Opportunities`. Add an image description and any applicable optional sections. Drafts intended for local preview use `status: "Draft"` and `published: false`. Keep all confidential source material outside the repository.
2. Confirm the public copy, seller authorization, brokerage and advertising approval, transaction structure, and image permissions. For an approved photo of the actual property, inspect the image for identifying text or features and strip identifying metadata.
3. After explicit publication approval, move the approved record into `src/data/listings/published.js`, set `status: "Active"` and `published: true`, and remove its draft entry. Put the approved, optimized image in `public/assets` and reference its root-relative path so it can also serve as a social preview. The public catalogue supports `Active`, `Under Offer`, and `Sold` with publication enabled. Keep drafts and withdrawn records outside the public registry and remove unused public images when withdrawing a listing.
4. Run `npm run lint`, `node --test`, and `npm run build`. Check the generated listing HTML, the sitemap, category filters, mobile navigation, and an authorized enquiry delivery through Web3Forms in an approved environment. Review the Vercel preview routing and direct links before promoting the approved build to production.
