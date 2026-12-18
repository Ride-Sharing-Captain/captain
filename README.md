# Rideshare landing page

This is a responsive, single-page React landing page designed to be reused for
different rideshare brands.

## Customize the brand

1. Update `src/config/brand.ts` with the platform name, logo image path,
   tagline, contact email, and Passenger/Partner store URLs.
   Put logo files in `public/` and use a root-relative path such as
   `/brand-logo.svg` for `logoImageUrl`.
2. Update the color variables in `src/global.css` to change the palette.
   Components use Tailwind utility classes and reference those variables for
   color; layout and typography stay in the components.
3. Replace the sample image and `example` email with approved brand assets and
   contact details before publishing. Until app store URLs are set, the
   download options stay visible as “Coming soon” and are not clickable.

The landing page is composed from focused components in
`src/components/landing/`; each section can be imported independently. Tailwind
CSS v4 is integrated through Vite. The FAQ accordion is a local shadcn-style
component built on Radix UI. `RideRequestForm.tsx` remains available as a
reusable component for a future web-booking flow; the current landing page
directs riders to the app downloads.

## Deploying to GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, go to **Settings → Pages** and set **Source** to
   **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds and deploys the site on every push to
   `main`. Vite uses a relative asset base so it works at any repository path.
