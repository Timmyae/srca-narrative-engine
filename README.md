# SRCA Field Narrative Engine

EMS narrative generator for Saudi Red Crescent Authority (SRCA) paramedics.

Rule-based. No AI calls. All logic runs in the browser.

## What it does

- Generates ePCR narratives from shorthand field notes
- Bilingual output: English + Arabic
- 8 report modes: Transported, Refusal, Treated on Scene, Cardiac Arrest, Traumatic Arrest, Interfacility Transfer, Mental Health, Standby
- Follows SRCA Clinical Practice Guidelines
- Quality check engine validates every report before output
- 43 quick-insert chips for fast field entry
- Mobile-first dark UI for field use

## SRCA Protocol Logic

Built on the official SRCA Clinical Practice Guidelines:
- G-1 General Patient Care
- R-1 Cardiac Arrest (Asystole/PEA/VF/pVT)
- T-5 Traumatic Cardiac Arrest
- C-1 Chest Pain and ACS
- S-4 Care Refusal
- G-6 Interfacility Transport
- S-5 Chemical and Mechanical Restraints

## Safety Rules

1. Never invents data not entered by the paramedic
2. Never assumes medications, procedures, vitals, rhythms, or physician orders
3. Uses neutral wording for missing information
4. Mode-specific validation (refusal requires capacity/risks/signature, cardiac arrest requires rhythm/CPR/airway/meds/outcome)

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Pure client-side logic (no backend required)
- Deployed on GitHub Pages

## Development

```bash
npm install
npm run dev
```

Build for production:
```bash
npx vite build
```

Output goes to `dist/public/`.

## Shorthand Parser

The engine understands EMS shorthand:

| Input | Parsed as |
|-------|-----------|
| `Pt M 30` | 30-year-old male |
| `A/Ox3` | Alert and oriented x3 |
| `GCS 15` | Glasgow Coma Scale 15 |
| `CP` | Chest pain |
| `SOB` | Shortness of breath |
| `BGL 59` | Blood glucose 59 |
| `fent 30 mcg` | Fentanyl 30 mcg |
| `epi x4` | Epinephrine 4 doses |
| `LUCAS` | Mechanical CPR device |
| `LMA` | Laryngeal mask airway |
| `c collar` | Cervical collar |
| `hx DM` | History of diabetes |

## License

MIT
