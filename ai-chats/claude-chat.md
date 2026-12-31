# AI chat record: FileSure company search

**This is a summary written by Claude (the AI assistant), not a word-for-word transcript.**

## My opening brief (condensed)
Build a company search website for the 600 records in `companies.csv`: search by name, old name and CIN, fuzzy matching, state and status filters, CSV download, mobile support. Use HTML, CSS, vanilla JavaScript, Fuse.js and free hosting. Work in phases, explain simply, do not invent records, do not change data silently, and do not claim anything works without testing.

## What happened
| Step | My request | What the AI did |
|---|---|---|
| Start | Sent the brief | The CSV was not attached, so the AI asked for it |
| Phase 1 | Uploaded the CSV | Inspected it: 600 rows, 7 columns, unique CINs, 510 blank old names, many shared names |
| Phase 2 | "Okay" | Proposed the design, ranking order and no fuzzy matching for wrong CINs |
| Phase 3 | "Okay" | Wrote the three code files and ran browser tests with a stand-in for Fuse.js |
| Questions | Asked for steps and how Fuse.js is used | Explained running the site, the code flow and the CDN script |
| Checks | Reported checking fuzzy search with no errors | Gave CSV download checks |
| Fix | Asked to continue | Added any-order word matching (`logistics manthan`) and retested |
| Phase 8 | Asked to continue | Wrote the README and deployment steps |

## Weaknesses the AI identified
- Word order was not handled well in the first version (fixed).
- Fuzzy strictness (`threshold: 0.3`) has had limited tuning.
- "Reset filters" keeps the search text.
- The AI could not run Fuse.js in its test environment.
