# 📊 CRM App

A customer relationship management (CRM) web app built with **React and TypeScript**. Manage contacts, track deals through the sales pipeline and log every call, email and meeting — with an analytics dashboard on top.

🔗 **Live demo:** https://alaa17gh.github.io/CRM-APP/

## Features
- 📈 **Dashboard** with key numbers and a bar chart (Recharts)
- 👥 **Contacts**: add, edit, delete, search and filter by status (lead, customer, inactive), plus a detail page for each contact
- 💼 **Deals**: track value and stage — prospecting → proposal → negotiation → closed won / lost — with search and stage filters
- 📝 **Activities**: log calls, emails, meetings and notes linked to contacts
- 💾 Data saved in the browser (localStorage) through a custom `useLocalStorage` hook
- 🧭 Multi-page routing with a 404 page

## Tech stack
| | |
|---|---|
| UI | React, TypeScript |
| Charts | Recharts |
| Routing | React Router |
| State | React Context API + custom hooks |
| Icons | React Icons |
| Build | Vite, deployed to GitHub Pages |

## Project structure
```
src/
├── components/   # Layout, Navbar
├── context/      # CRMContext (global state)
├── data/         # Mock data
├── hooks/        # useLocalStorage
├── pages/        # Dashboard, Contacts, Deals, Activities (+ add / edit / detail pages)
└── types/        # Contact, Deal, Activity interfaces
```

## Run locally
```bash
git clone https://github.com/alaa17gh/CRM-APP.git
cd CRM-APP
npm install
npm run dev
```

---
Built by [Alaa Aljanaby](https://alaa17gh.github.io/Alaa-Portfolio) · [LinkedIn](https://www.linkedin.com/in/alaa-aljanaby)
