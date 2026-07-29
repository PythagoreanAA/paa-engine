# PAA AI Reading Engine — Integrated Build

This package preserves the supplied public Birth Root page and adds:

- full birth-name input
- deterministic Birth Root and full-name calculation
- ordered Birth Root → Full Name Glyph relationship
- authored glyph doctrine extracted from the supplied page
- server-only OpenAI Responses API generation
- Stripe Checkout creation and server-side payment verification
- removal of the localStorage preview-unlock bypass

## Deploy

1. Upload this directory to a GitHub repository.
2. Import the repository into Vercel.
3. Add the variables from `.env.example`.
4. Create a one-time Stripe Price and place its ID in `STRIPE_PRICE_ID`.
5. Deploy.

## Doctrine warning

The supplied page contains glyph doctrine but no canonical ordered pair corpus. The prompt therefore permits only careful comparative synthesis between the two authored glyph records. Replace that provisional behavior with canonical pair files when PAA relationship doctrine is complete.
