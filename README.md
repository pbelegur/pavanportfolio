# Pavan Gururaja — engineering portfolio

A static portfolio with five project case studies and a custom 404 page. No build step or backend is required. The small project filter is progressive enhancement: all cards remain available with JavaScript disabled.

## Local preview

From this directory run `python -m http.server 8000`, then open http://localhost:8000/. Project pages work through the same server. Shared styling and the optional filter live in `assets/css/site.css` and `assets/js/site.js`; each case study has an `index.html` under `projects/`. The architecture diagrams are editable semantic HTML with no remote rendering dependency.

## Deployment

In Netlify, select this directory as the publish directory and leave the build command empty. Review the resume and Netlify site settings before publishing.

## Evidence and validation

See [the verification report](docs/verification.md) for browser sizes, local measurements and audit limits. Each project case study links directly to its source and reports. The public resume removes the phone number from the supplied PDF while preserving employment dates. Confirm whether the resume's ASU “Present” date remains current before publishing.

The separate FastAPI PromptyOptimizer repository was inaccessible during review. The site describes only the independently verified browser implementation. The original downloaded workspace had no Git metadata; the changes were transferred into a fresh clone for review.
