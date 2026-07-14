# Visible Signal: CGA Assessment Escalation

A clinician-facing research prototype that translates longitudinal evidence on constipation-related toileting and continence difficulty into a structured prompt for comprehensive geriatric assessment (CGA).

The website is aligned with the manuscript:

> *Constipation-related toileting and continence difficulty as a clinical trigger signal for cognitive and multidimensional vulnerability transitions in later life.*

## Clinical scope

The prototype supports one question: when an older adult develops a new, recurrent or persistent bowel, toileting or continence difficulty, should the clinical review extend beyond symptom management to CGA?

It presents:

- the candidate CGA consideration zone of predicted multidimensional risk from 0.35 to 0.50;
- the CHARLS prediction gains for high non-cognitive vulnerability and overall adverse state;
- the dynamic gradient across stable absence, remission, relapse and persistent symptoms;
- the stronger signal in low-to-middle baseline vulnerability;
- the cognition-only, functional-network, cross-cohort and causal boundaries;
- a liquid-intake slider used only for clinical context, not risk calculation.

## Important boundary

This is a research communication prototype. It does not:

- calculate an independently validated individual probability;
- diagnose constipation, cognitive impairment, dementia or frailty;
- establish that constipation causes cognitive decline;
- recommend laxatives, hydration targets or other treatment;
- replace clinical judgement or CGA.

Do not enter names, identifiers or personal health information. The website is static and does not transmit or store submitted information.

## Run locally

Requirements: Node.js 20 or later and pnpm.

```bash
pnpm install
pnpm dev
```

Open the local address printed by Vite. To verify the production build:

```bash
pnpm build
pnpm preview
```

## Publish with GitHub Pages

1. Create an empty GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Commit and push to the `main` branch.
4. In **Settings > Pages**, select **GitHub Actions** as the source if it is not already selected.
5. Open the **Actions** tab and wait for `Deploy website to GitHub Pages` to complete.

The public address will normally be:

```text
https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/
```

The Vite build uses relative asset paths, so it works for both user pages and project pages without editing the repository name into the source.

## Repository structure

```text
.github/workflows/deploy-pages.yml  GitHub Pages deployment
public/evidence/                     manuscript figures displayed by the site
src/App.jsx                          clinical content and interactions
src/styles.css                       responsive visual design
CITATION.cff                         software citation metadata
WEBSITE_MANUSCRIPT_INTEGRATION.md    rules for citing the public website
```

## When to cite the website in the manuscript

Do not cite a local or changing development URL. After the public release is frozen, create a versioned archive, ideally with a Zenodo DOI, and add the permanent URL and DOI to the Data sharing statement or Supplementary Methods. Do not position the website as a validated calculator in the title, abstract or primary results.

## Authors

- Yu Song
- Zhen-hui Zhang
- Ying-zi Hu
- Shiyu Gao
- Ying-chao Liu, corresponding author

The Second Affiliated Hospital of Zhejiang Chinese Medical University, Hangzhou 310005, Zhejiang, China.

Contact: 19974015@zcmu.edu.cn

## Licence

Copyright (c) 2026 the authors. All rights reserved. See [LICENSE.md](LICENSE.md).
