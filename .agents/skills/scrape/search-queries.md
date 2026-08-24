# Search Queries for Job Scraper

Rainard's customized job search across Philippine boards, international remote, and select European roles.

## Search Sites

### Primary (Remote-first, PH-based):
- **LinkedIn Jobs** - global remote positions (filter: remote, no location required)
- **Upwork** - freelance/contract AI alignment, technical writing, marketing automation
- **We Work Remotely** - dedicated remote job board
- **FlexJobs** - vetted remote positions (requires subscription, but high quality)
- **Indeed.ph** - Philippines job board with remote filter
- **Jobstreet.com.ph** - major PH job portal
- **Kalibrr.com** - Philippine tech/startup jobs

### Secondary (International Remote + European):
- **site:linkedin.com/jobs** - global searches (remote + Philippines)
- **AngelList** - AI/startups, remote roles
- **Y Combinator jobs** - startup roles
- **Remote.co** - remote-only board
- **Dribbble/Behance** - for design/content hybrid roles
- **site:jobindex.dk** - Danish remote roles only
- **HireAsia** - Southeast Asia remote positions

## Query Categories

Queries grouped by your actual skill areas and remote focus.

### Priority 1: AI Alignment & Evaluation

Your core expertise. These are the highest-value roles.

```
site:linkedin.com/jobs "AI alignment" remote
site:linkedin.com/jobs "AI safety" remote
site:linkedin.com/jobs "AI evaluation" remote OR "AI annotation"
site:linkedin.com/jobs "output evaluation" remote
"AI alignment specialist" remote
"responsible AI" remote
"AI researcher" remote
site:upwork.com "AI alignment" OR "AI safety"
site:upwork.com "evaluation" "machine learning"
```

### Priority 2: Technical Marketing & Content Strategy

Your secondary expertise. Strong fit for roles you can own.

```
site:linkedin.com/jobs "AI marketing automation" remote
site:linkedin.com/jobs "technical marketing" remote
site:linkedin.com/jobs "content strategy" SEO remote
site:linkedin.com/jobs "marketing automation" remote
site:linkedin.com/jobs "AI researcher" "content" remote
"product marketing manager" AI remote
"demand generation" remote
site:upwork.com "technical writing" AI
site:upwork.com "content strategy" OR "content marketing"
"marketing operations" remote
```

### Priority 3: Paralegal & Legal Tech

Competency-based, good fallback with immediate earning potential.

```
site:linkedin.com/jobs "paralegal" remote
site:linkedin.com/jobs "legal operations" remote
site:linkedin.com/jobs "conveyancing" remote OR "property law"
site:linkedin.com/jobs "legal tech" OR "LegalTech"
"legal assistant" remote
site:upwork.com "legal" "research" OR "writing"
```

### Priority 4: Adjacent Roles (Product, Operations, Research)

Flexible roles where your background maps well.

```
site:linkedin.com/jobs "product manager" AI remote
site:linkedin.com/jobs "operations manager" tech remote
site:linkedin.com/jobs "research" "AI" remote
site:linkedin.com/jobs "policy" AI remote
"community manager" tech startup remote
site:upwork.com "researcher" OR "analyst"
```

### Priority 5: Broader Tech / Startups

Catch-all for emerging opportunities.

```
site:linkedin.com/jobs remote Philippines tech
site:linkedin.com/jobs startup remote "full stack"
site:angellist.com startup remote
site:ycombinator.com jobs
site:indeedph.com "tech" remote
site:jobstreet.com.ph remote work
```

## Location & Timing Filters

**Remote requirement:**
- ALL searches must include "remote" OR "work from home" OR explicitly match remote boards
- De-prioritize (flag as secondary) any on-site positions in PH unless exceptional fit
- Reject positions requiring relocation outside PH/Asia

**Geographic preference:**
- Fully remote (preferred)
- Philippines-based remote
- Asia-based remote (PST +8 compatible)
- Reject: US-only business hours, require on-site outside PH

**Date filter:**
- Only include jobs posted within the last 14 days
- Prioritize positions with application deadlines 7+ days out
- Flag "date unknown" but include if promising fit

**Timezone:**
- Prefer roles compatible with Philippine Standard Time (UTC+8)
- Include async-first remote roles
- Deprioritize strict US business hours only

## Adapting Queries

When user specifies a focus area:
- "/scrape alignment" → run Priority 1 queries + generate custom AI safety/evaluation queries
- "/scrape marketing" → run Priority 2 queries + generate demand gen + product marketing queries
- "/scrape legal" → run Priority 3 queries + contract law specific queries
- "/scrape broad" → run all Priority 1-4 queries in parallel

For each focus, also generate 2-3 site-specific queries tailored to that domain's keywords and job boards.
