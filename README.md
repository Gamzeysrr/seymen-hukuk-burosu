# Seymen Hukuk Bürosu

Mobile-first Next.js website concept. Built with the App Router, TypeScript, Tailwind CSS, Motion for React and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

- Set `NEXT_PUBLIC_SITE_URL` to the verified site domain so sitemap and robots metadata use the correct host.
- Review the FAQ answers in `src/data/faq.ts` whenever the relevant legislation changes.
- Confirm which practice areas the firm provides before presenting them as services.
- Add verified founder biographies, contact details, map location, and final KVKK/privacy text.
- Configure a server-side contact delivery provider and spam protection before treating the contact form as live. The current form displays a clear demo status and does not send messages.
- Review all public-facing copy for professional advertising rules before launch.

The shared architectural image and supplied logo are in `public/images`.
