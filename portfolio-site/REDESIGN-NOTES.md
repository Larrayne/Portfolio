# Larrayne.dev portfolio redesign

This project now includes six matching portfolio routes:

- `/` — Home
- `/about` — About
- `/skills` — Technical Skills
- `/projects` — Project showcase (retains the existing project data, filters, search and code previews)
- `/experience` — Work Experience and Education
- `/contact` — Contact details and enquiry form

## Run locally

From `portfolio-site`:

```bash
npm ci
npm run dev
```

For a production build:

```bash
npm run build
```

The Resume navigation link currently opens an email request to obtain the CV; add a CV PDF and update that link if you want a direct download.
