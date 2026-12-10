# AVORA — Real Estate Marketing Agency website

Static bilingual (Arabic / English) website. Each section has its own page:

| Page | File |
|---|---|
| Home | `index.html` |
| Properties (search & filters) | `properties.html` |
| Property details | `property.html?code=AV-EG1001` |
| Projects | `projects.html` |
| Investment opportunities | `investment.html` |
| About | `about.html` |
| Market insights | `insights.html` |
| Contact | `contact.html` |

- **Contact details & social links:** edit `CONFIG` at the top of `app.js`.
- **Listings:** `data.js` holds clearly-labelled sample data. Replace it with real listings, or connect the AVORA platform API (`CONFIG.apiBase`).
- **Publishing:** Settings → Pages → Deploy from branch → `main` / root.
