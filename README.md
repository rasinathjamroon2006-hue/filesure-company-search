# FileSure company search

A search website for 600 fictional Indian companies. It runs fully in the browser, with no server or database.

## Features
- Search by current name, old name or CIN
- Fuzzy name search for spelling mistakes (Fuse.js 7.0.0)
- State and status filters
- CSV download of all matching records, with the original columns and values
- Table on laptops, cards on phones

## Run locally
Open the folder in VS Code and start `index.html` with the Live Server extension. An internet connection is needed for Fuse.js and the font.

## Files
| File | Job |
|---|---|
| `index.html` | Page structure |
| `style.css` | Design and mobile layout |
| `script.js` | CSV reading, search, filters, display, export |
| `companies.csv` | Dataset (unchanged) |
| `ai-chats/` | Record of AI assistance |

## Design decisions
- Direct matches rank above fuzzy matches.
- A wrong CIN is never fuzzy matched, because a similar CIN is a different company.
- Company names repeat in the data, so the CIN is the unique identifier.
- Data is added to the page with `textContent`, so it cannot run as code.

## Test cases
| Test | Input or action | Expected |
|---|---|---|
| Exact CIN | `U16488TG1997PTC100685` | 1 company |
| Old name | `Harbourly Electricals Pvt Ltd` | Includes companies formerly using that name |
| Misspelling | `manthan logistcs` | Manthan Logistics companies near the top |
| Word order | `logistics manthan` | Manthan Logistics companies |
| Wrong CIN | `U99999TN2000PTC999999` | No-results message |
| No results | `zzzzqqq` | Message shown, download disabled |
| Empty search | Clear the box | 600 companies |
| Long input | Paste 500 characters | Stops at 100 |
| Filters | Telangana + Active | 24 companies |
| CSV | Download with those filters | 24 records and a header |
| Mobile | Open on a phone | Cards, no sideways scrolling |

Automated browser checks during development used a stand-in for Fuse.js, so fuzzy matching (the misspelling test) must be checked manually.

## Limitations
- Fuzzy strictness (`threshold: 0.3`) has had limited tuning.
- "Reset filters" keeps the search text.
- All data is downloaded to the browser, which suits 600 records but not millions.

## AI use
Built with help from Claude (an AI assistant) for planning, code and testing. See `ai-chats/`.
