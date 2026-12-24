# Pavan Gururaja — engineering portfolio

A single-page portfolio with expandable experience, project case studies, education, certifications, technical stack and contact sections. Project benchmarks are included with TensorServe. The previous case-study URLs remain available for existing bookmarks but are excluded from search indexing. No build step or backend is required.

## Local preview

From this directory run `python -m http.server 8000`, then open http://localhost:8000/. Project pages work through the same server. Shared styling lives in `assets/css/site.css` and `assets/css/home.css`; `assets/js/home.js` opens sections for navigation and deep links. The `projects/` pages are retained as legacy URLs. The architecture diagrams are editable semantic HTML with no remote rendering dependency.

## Deployment

In Netlify, select this directory as the publish directory and leave the build command empty. Review the resume and Netlify site settings before publishing.

## Evidence and validation

See [the verification report](docs/verification.md) for browser sizes, local measurements and audit limits. Each project case study links directly to its source and reports. The public resume removes the phone number from the supplied PDF while preserving employment dates. Confirm whether the resume's ASU “Present” date remains current before publishing.

The separate FastAPI PromptyOptimizer repository was inaccessible during review. The site describes only the independently verified browser implementation. The original downloaded workspace had no Git metadata; the changes were transferred into a fresh clone for review.
