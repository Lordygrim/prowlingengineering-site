# What is in this version (v6)

- Next.js 15.5 + React 19 + TypeScript + Tailwind, App Router layout
- Pages: Home, Services, About us, EHS, Contact (no blog)
- Home page "What we build" is a tabbed section like your recording:
  Civil Engineering (numbered sections, including Smart water meters and Smart power meters),
  Information, Communication & Technology (ICT), and Clean Energy
- Home page: the "Ready to start your project?" section now starts with an "Our working process" row
  (General analysis, Work contract, Structure design, Project planning & execution, Project handover)
- The Services page lists the same items as the home tabs, grouped under Civil Engineering,
  ICT and Clean Energy (11 tiles in total). Both pages read from HOME_TABS in lib/site.ts
- Quote form sends to HubSpot (EU region); HubSpot settings are in .env.local

Check you are running this version:  grep -n "HOME_TABS" lib/site.ts

- Services page: each item sits in a row with a picture beside the tile, alternating left and right.
  Put your photos in public/images/services/ (names listed in the README.txt there); until then a
  branded placeholder illustration is shown.
