# One Home: five apps, one product
 
Live: [https://one-home-app.vercel.app]
 
One app that holds Projects, Clients, Finance, Hiring and Sales, built on a small design system so every part feels like the same product.
 
## Run it
```bash
npm install
npm run dev
```
 
## How it fits together
- `src/data/data.js`: one sample data file for all five apps. Every item has `waitingOn: 'client' | 'us'`, so the same two lists work everywhere. One client (Kestrel Motors) appears in every app, so the client page has something to pull from each.
- `src/design-system/`: tokens (colours, type scale, spacing, light and dark themes) and 8 components: Button, Input, Table row, Status tag, Card, Tabs, Alert, Empty state. Every page uses only these. The `/design` page shows all of them.
- Navigation: a sidebar on a laptop, a bottom bar on a phone. The "Viewing as" switch shows how an Editor, who only needs Projects and Clients, sees just those two (and Home shows only their work).
- **Home**: what needs attention today across all five parts, split into waiting on us and waiting on client, with late items marked.
- **Before the client call** (`/clients/:id`): the client's last message is the first thing on the page, with no scrolling. Below it: how many items wait on us and on the client, an alert for any overdue invoice, both waiting lists, and one card per app.
 
## Decisions
- Colour always means the same thing: red is late, amber is waiting on the client, blue is waiting on us, green is done. Text always comes with the colour, so nothing depends on colour alone.
- Every item belongs to one client and one of two states (us or client). This keeps the whole app answerable with the same two questions.
- Finance, Hiring and Sales are simple lists on purpose. The effort went into Home and the client page.
- Not built: login, editing data, and a real backend. The data is sample data in a file.
 
## How I used AI
I used Claude (an AI assistant) to plan the structure, design the sample data, and help write the components and pages step by step. I set up the project, ran and tested every step on my laptop and phone, fixed the errors that came up, and committed as I went. 