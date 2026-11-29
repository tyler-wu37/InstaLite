# Architecture

- Compose Tampermonkey exports in `src/lib/userscript.ts` from the existing CSS and JS generators; this keeps exported behavior aligned with Settings without duplicating filtering rules.