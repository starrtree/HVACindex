# HVAC Equipment Library

This repository is the app container for an evidence-first commercial HVAC equipment library. The current implementation is intentionally a prototype shell: it supports browsing, equipment detail layouts, source citations, image provenance placeholders, expertise-level tabs, system bundle pages, and simulation placeholders without expanding unsupported technical content.

## Intended stack

- **Codex/app repo:** builds the UI container, reusable components, data loaders, and interaction patterns.
- **HVAC Equipment Library Source Vault:** stores standards, manufacturer documentation, submittals, IOM manuals, wiring diagrams, images, and NotebookLM exports.
- **ChatGPT Deep Research:** helps discover and synthesize source packets, but does not become the source of truth.
- **NotebookLM:** helps summarize approved batches of source material for teaching drafts, diagrams, and slide outlines.
- **JSON/CSV structured data:** acts as the contract between research and the app.
- **Static browser app:** renders the interactive learning library from structured data without external runtime dependencies in this sandbox.

## Research-to-app workflow

1. Collect sources in the source vault before writing publishable technical copy.
2. Build a source packet for each equipment family.
3. Convert the reviewed packet into the approved equipment JSON shape.
4. Keep claim-level source IDs attached wherever possible.
5. Mark unsourced or partially sourced content as `needs verification` or `placeholder`.
6. Import approved JSON into `src/data/equipment/` or `src/data/systems/`.
7. Use the app to browse, QA, and identify missing citations or visuals.

## Minimum evidence packet for publishable equipment records

Each equipment card should have the following before it is treated as publishable:

- One standards or reference anchor.
- One rated-performance or certification source where applicable.
- One manufacturer submittal or cut sheet.
- One installation/O&M manual.
- One controls or wiring source when the device is actively controlled.
- One safety/code source where relevant.
- At least one verified image or diagram source with license and attribution notes.

## Content rules

- Do not add unsupported technical claims.
- Do not copy long copyrighted passages into app data.
- Paraphrase, cite, and keep source links attached to claims.
- Track image license, source URL, attribution, and usage notes from day one.
- Treat standards, codes, government/public guidance, certification bodies, and manufacturer IOM/submittal/application guides as preferred evidence.
- Use AI-generated NotebookLM or Deep Research outputs as drafting aids only; never treat them as source material.

## Data structure

The starter data model is documented in `src/types/equipment.js`, `src/types/system.js`, and `src/types/source.js`. Mock equipment records live in `src/data/equipment/`, while mock system bundles live in `src/data/systems/`.

The mock records intentionally include placeholder copy and internal-note sources so the UI can be built without pretending the research is complete.

## First 10 target equipment cards

1. RTU
2. AHU
3. VAV Box
4. DOAS
5. MAU/MUA
6. Exhaust Fan
7. Kitchen Hood
8. Split System
9. VFD
10. Louver

## First 5 target system bundles

1. Small Retail RTU System
2. School AHU + VAV System
3. DOAS + VRF System
4. Commercial Kitchen Hood + Exhaust + Make-Up Air System
5. Hydronic Plant System

## Development

Install dependencies and run the app locally:

```bash
npm install
npm run dev
```

Validate the structured data contract:

```bash
npm run build
```
