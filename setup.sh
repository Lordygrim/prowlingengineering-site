#!/usr/bin/env bash
# One-step setup: installs the packages and starts the site.
set -e
[ -f .env.local ] || cp .env.example .env.local
npm install
npm run dev
