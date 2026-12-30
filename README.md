# DevJobs SL — Interactive Job Board

Live demo: devjobs-sl.lochanabandara116.workers.dev

A searchable, filterable job board built as a frontend portfolio sample.

## Stack
- React + TypeScript (Vite)
- React Router (client-side routing)
- Tailwind CSS v4
- Cloudflare Pages (CI/CD from GitHub)

## Features
- Debounced search synced to URL query params
- Stack + employment type filters
- Pagination (6 per page, 25 mock jobs)
- Loading skeletons, error state (search `boom`), empty state
- Job detail route with refresh-safe SPA fallback (`public/_redirects`)
- Saved jobs persisted in `localStorage`
- AbortController race-condition safety