# Senior Living Market Demand: NY / CT / NJ Drive Band

*Prepared October 19, 2026 for Ben (CEO). Hurdle: 6.5% stabilized yield on cost (YOC). The model is RiverSpring Living (Riverdale, Bronx).*
*Companion data file: `county_markets.csv` (same folder).*

**How to read the tags**
- **[V]** = Verified. The number was read from the cited page on the date above.
- **[V-2]** = Verified, but from a secondary site that republishes Census or industry data.
- **[I]** = Inferred. This is my estimate or background industry knowledge, and it needs to be confirmed. Do not underwrite on an [I] number.

**Research limits you should know about.** The Census API needs a key and refused requests from this environment. Census bulk files were blocked. Genworth/CareScout metro-level costs, and NIC MAP metro data for NY, Bridgeport, New Haven, Hartford and Trenton, are behind subscriptions or interactive tools that could not be reached. The web-search budget ran out partway through the work. Because of this, every metro-specific occupancy figure below is secondary. Before committing land money, buy a NIC MAP pull (or a CBRE/JLL market study) covering the shortlisted PMAs.

---

## 1. Macro: occupancy is at a cycle high and the supply pipeline is close to empty

| Metric | Value | Period | Source |
|---|---|---|---|
| Occupancy, NIC MAP Primary + Secondary markets (99 metros) | **90.1%**, highest since late 2007 | Q2 2026 | [V] https://www.nicmap.com/blog/senior-housing-construction-trends/ |
| Occupancy, 31 Primary Markets | 89.9% as first reported, 89.8% as restated in October (Q1 2026: 89.5%) | Q2 2026 | [V] https://www.nicmap.com/news/occupancy-in-senior-housing-climbs-as-half-of-primary-markets-top-90/ |
| Majority-IL occupancy / Majority-AL occupancy | 91.5% / 88.6% (AL projected to pass 90% in early to mid 2027) | Q2 2026 | [V] nicmap.com construction-trends blog |
| Metros above 90% / above 92% | 57 of 99 / 23 | Q2 2026 | [V] same |
| Units under construction (99 metros) | **<24,000**, lowest since mid-2012 | Q2 2026 | [V] same |
| Units under construction (31 primary markets) | <16,000; inventory growth only **0.4% YoY** | Q2 2026 | [V] nicmap.com occupancy-climbs release |
| Construction starts, 31 primary markets | Down 77% from recent peak (JLL) | Q4 2025 | [V] https://www.jll.com/en-us/newsroom/seniors-housing-investment-reaches-decade-high-of-24-billion |
| Delivery pace vs. need | About 10,445 units/yr, roughly 10% of the >100,000 units/yr needed to hold 90% through the late 2030s | Q3 2026 | [V] https://irei.com/news/senior-housing-occupancy-nears-record-high-as-majority-of-markets-surpass-90/ |
| National occupancy, Q3 2026 | Above 90%; majority of markets above 90% | Q3 2026 | [V] irei.com (NIC release Oct 2, 2026) |
| Same-store asking-rent growth | **4.3% YoY** (AL 4.4%, IL 4.2%); pre-pandemic trend was 3.0 to 3.5% | Q3 2025 | [V] https://www.nicmap.com/blog/senior-housing-five-key-trends-to-watch-in-2026/ |
| Forward rent growth | CBRE forecasts >5%/yr over the next 36 months; 82% of investors expect 3 to 7% | H1 2026 | [V] https://www.cbre.com/insights/reports/us-senior-housing-and-care-investor-survey-h1-2026 |
| Long-run supply gap | About $800B at the current pace; >$1T of investment needed by 2041 | 2025 | [V] nicmap.com five-trends blog |
| Share of 140 markets with nothing under construction | Nearly 60% (about one-third three years earlier) | Q3 2025 | [V] same |

**NY metro.** NIC MAP reports the New York metro at **at least 91% occupancy, with effectively no new supply in the pipeline**. The same source places Boston, Baltimore and Philadelphia in that group (Boston 93.6% in Q1 2026). [V-2] https://www.mmcginvest.com/post/u-s-senior-housing-market-report-2026-outlook-occupancy-cap-rates-and-forecasts-through-2031. Separately, New York was the **#1 metro for senior housing transactions in 2025**: $766M across 13 properties at **$311,525/unit**, for the first three quarters. [V] https://www.nicmap.com/news/nic-map-releases-top-markets-for-senior-housing-transactions-of-2025/

The NIC MAP metro view does not cover the Bridgeport-Stamford, New Haven, Hartford, Trenton or Poughkeepsie/Kingston markets publicly. They have to be bought.

## 2. Pricing: CareScout and operator listings

**CareScout (Genworth) 2025, state medians** [V] https://assets.carescout.com/x/8fcb50422f/282102.pdf

| | Assisted living /mo | Nursing home private /day | Semi-private /day |
|---|---|---|---|
| US | $6,200 | $355 | $315 |
| New York | $7,110 | $550 | $511 |
| New Jersey | $8,710 | $475 | $420 |
| Connecticut | $9,118 | $550 | $500 |

The 2025 metro tables were not reachable. Older 2024 metro numbers republished on payingforseniorcare.com are not reliable enough to underwrite on. For example, they show Poughkeepsie at $2,845 and Kingston at $3,711, which look like thin-sample artifacts. Trenton is $8,975 (2024). [V-2]

**Operator AL listings.** These are “starting at” prices shown on caring.com directories in October 2026 [V-2]. They are base AL rents only: level-of-care fees typically add $1,000 to $3,500/mo, and memory care runs 25 to 40% higher [I].

**Correction, December 24, 2026.** Several of these directory prices were higher than the operators’ own published starting prices, studio / one-bedroom: Sunrise of Scarsdale $11,100 / $12,900; Sturges Ridge none / $11,560; Sunrise of Livingston $8,000 / $9,400; Mountain Lakes $6,000 / $8,100; Madison $8,200 / $9,400; Fairfield $6,500 / $8,100; Benchmark at Roseland $7,605 / $8,060; Brookdale Florham Park $6,340. The Delaney at The Green and Maplewood at Southport do not publish prices. Use the operators’ figures (data/lp-evidence.json); the rows below are kept as the October 2026 record. [V]

| Submarket | Communities and listed monthly price |
|---|---|
| **Westchester** (https://www.caring.com/senior-living/assisted-living/new-york/westchester-county) | Sunrise of Scarsdale $11,525; Benchmark at Mount Pleasant, Thornwood (opening) $9,810; The Club at Briarcliff Manor $9,555; Monarch Coopers Corner $8,500; Atria on the Hudson $8,445; Sunrise of Crestwood $7,995; Atria Woodlands $7,795; Atria Briarcliff $6,745 |
| **Fairfield Co., CT** (…/connecticut/fairfield-county) | Meadow Ridge (Redding, CCRC) $12,850; Sturges Ridge (Fairfield) $12,550; Maplewood at Southport $9,475; Benchmark Ridgefield Crossings $8,900; Maplewood Darien $8,550; Sunrise Fairfield $8,451; Atria Darien $8,295; Sunrise Wilton $8,238; Benchmark Stamford $7,225; Atria Stamford $5,845 |
| **Morris Co., NJ** (…/new-jersey/morris-county) | The Delaney at The Green (Florham Park) $10,800; Sunrise Mountain Lakes $9,971; Sunrise Madison $9,333; Sunrise Randolph $8,755; Brookdale Florham Park $7,165; Juniper Village Chatham $7,135; Sunrise Morris Plains $6,840 |
| **Bergen Co., NJ** (…/new-jersey/bergen-county) | Sunrise Edgewater $9,029; Sunrise Franklin Lakes $8,907; The Pointe at Teaneck $8,650; Brighton Gardens Saddle River $7,357; Sunrise Cresskill $5,810; Sunrise Woodcliff Lake $5,654 |
| **Essex Co., NJ** (…/new-jersey/essex-county) | Little Senior Residence (Montclair) $11,250; Sunrise Livingston $9,971; Sunrise West Essex $8,238; CaringWay/Green Hill (W. Orange) $7,200; Benchmark at Roseland $6,900 |
| **Somerset Co., NJ** | Sunrise Bridgewater $9,394; The Delaney of Bridgewater $8,700; Brookdale Hillsborough $8,625; Mira Vie Warren $5,965 |
| **Monmouth Co., NJ** | Sunrise Shrewsbury $9,424; Millennium Memory Care (Holmdel/Ocean/Matawan) $9,600; Sunrise Wall $8,330; Sunrise Marlboro $7,600; Sunrise Lincroft $7,418 |
| **Nassau Co., NY** | Sunrise East Meadow $9,090; Orchard Estate Woodbury $9,050; Atria Tanglewood $8,995; Sunrise Plainview $8,755; Sunrise Glen Cove $7,995; Atria Great Neck $6,145 to $6,578 |
| **Suffolk Co., NY** | Sunrise Huntington $9,029; Netherbay Bay Shore $8,995; Atria Bay Shore $8,595; Sunrise East Setauket $8,178; Sunrise Dix Hills $8,086 |
| **Rockland** | Sunrise New City $7,296; Promenade at Blue Hill $5,270 |
| **Hartford Co., CT** | River Ridge at Avon $8,745; Village at Buckland Court $7,530; Residence at Brookside (Avon) $6,940; Brookdale Chatfield $6,580 |
| **New Haven Co., CT** | Village at Mariner’s Point $8,900; Coachman Square Woodbridge $8,745; Benchmark Hamden $8,595; Carriage Green Milford $7,985 |
| **Mercer Co., NJ** | Brookdale Hillsborough $7,840; Maplewood at Princeton $6,750; most others $4,500 to $6,500 |

**Market averages for reference:** $5,479/mo (JLL, Q4 2025, all-type average) [V-2]. The priciest NIC primary markets have median IL rents of about $3,000 to $3,500 [V-2, NIC via Haven]. In the NY region, IL rents for new Class A product are typically $6,000 to $9,000/mo [I]. Verify IL rents with a rate shop.

**Takeaway.** Base AL rents of $9,000 to $12,500 are already achieved in a few specific pockets: Scarsdale/central Westchester, Darien/Fairfield/Westport/Redding, the Morris “golden triangle”, Livingston/Montclair, Bridgewater and the Two River area of Monmouth. Those are the only places where a 6.5% YOC is realistic on new construction (see section 4).

## 3. Capital markets, margins and construction cost

- **Development cost (CBRE, Q2 2026):** a national average of **$388,830 per revenue unit**, or $364/SF, up 23.6% since 2023. Hard cost is 72.5% ($262.75/SF), soft 16.2%, site 8.1% ($16,000 to $36,600/unit), FF&E $11,900/unit. **Average return on cost is 8.1%, down from 8.2%.** [V] https://www.cbre.com/insights/briefs/2026-senior-housing-development-costs
- **NY metro cost: $475,000 to $600,000/unit all-in**, and higher with structured parking or podium construction [I]. This applies NYC-area cost indices of roughly 1.25 to 1.4x the national average, plus land at $50,000 to $100,000+/unit in Westchester, Fairfield and Bergen. A Welltower working figure of “roughly $450,000 per unit in core markets” is cited by MMCG [V-2].
- **Cap rates, CBRE H1 2026:** Class A AL in core markets **6.5%** (down 28 bps in six months); IL, AL, MC, active adult and SNF all compressed 11 to 20 bps. [V] cbre.com investor survey. **CBRE H2 2025:** IL Class A core about 6.1%, non-core 6.8%; AL non-core 7.2%; free-standing MC 9.5 to 9.6%; SNF 12.0 to 12.3%. [V-2, CBRE via MMCG]
- **Rent required for new development:** CBRE says new development needs rents **15 to 20% above current market** in core markets. [V-2]
- **NOI margins:** REIT operating portfolios average above 25% (mid-2025), the highest since 2018 [V, NIC]. Welltower same-store is 27.7% (Q1 2026) [V-2]. Typical stabilized margins are IL 38 to 45%, AL 28 to 35%, MC 25 to 32%, and a CCRC/LPC with SNF 15 to 25% [I].
- **Spread:** a 6.5% YOC against Class A exit caps of 6.1 to 6.5% gives a thin development spread of 0 to 40 bps in core NY metro. **Develop only where you can hit 7%+ untrended, or reach 6.5% with a land basis below market** (a church, hospital or nonprofit partnership, or a RiverSpring-style affiliated campus).

## 4. YOC sanity check: what rent does 6.5% need?

**Formula.** Required monthly revenue per occupied unit = (Cost per unit × 6.5%) ÷ margin ÷ stabilized occupancy ÷ 12.

| Product | Cost/unit [I] | Margin [I] | Occupancy | Required blended rent incl. care fees |
|---|---|---|---|---|
| IL (rental) | $450,000 | 40% | 93% | **about $6,550/mo** |
| AL | $500,000 | 32% | 92% | **about $9,200/mo** |
| MC | $550,000 | 30% | 90% | **about $11,000/mo** |
| AL/MC blend (70/30) at $525,000 | | 31% | 91% | **about $10,100/mo** |

Compared with section 2, an AL/MC building clears 6.5% only where base AL rents of about $8,500 or more are already achieved, so that care fees lift the blend to about $10,000. That limits the field to the top-income towns. An IL-heavy or IL-led campus (RiverSpring-style IL, AL and MC on one site) clears more easily, because IL’s higher margin carries the AL. These are illustrative; replace the assumptions with a pro forma.

## 5. Demand methodology (for the market study and for town boards)

**Step 1. Primary market area (PMA).** Use a 5 to 10 mile radius, or 15 to 25 minutes’ drive, in suburban NY/NJ/CT, tightening to 3 to 5 miles in dense areas. The rule of thumb is that **about 70 to 80% of residents come from the PMA** [I]. Adult-child influence matters a lot: 20 to 30% of AL move-ins relocate to be near an adult child [I]. “80% capture” usually means this PMA-origin share. It does not mean a capture rate to aim for.

**Step 2. Age- and income-qualified households (AL).**

> Qualified HH = HH age 75+ in PMA with income ≥ (annual base rent ÷ 0.80 to 0.90)
> plus HH 75+ below that threshold whose income + annuitized home equity (e.g. home value × 0.90 net of sale costs ÷ 4 to 5 yrs of stay) clears it.

For a $9,000/mo AL rent, the income threshold is about $120,000 to $135,000 with income alone. Adding home equity drops it to about $60,000 to $80,000 in counties with median values of $550,000 to $700,000. **This is why the home-value column matters as much as the 65+ income column.** Use ACS B19037 (income by age of householder) and B25007/B25077 for owner-occupancy and value.

**Step 3. Need (AL/MC).**

> AL demand units = Qualified HH 75+ × % needing help with 2+ ADLs (≈ 8 to 12% at 75+, rising steeply at 85+) × (1 ÷ PMA share, e.g. ÷ 0.75) − existing + pipeline competitive units

**MC.** Dementia prevalence is about 11% at 65+ and about 33% at 85+ (Alzheimer’s Association) [I]. Apply this to the income-qualified 75+ base, and assume 15 to 25% of those people are in a residential setting [I].

**Step 4. IL.**

> IL demand = Qualified HH 75+ (income ≥ annual rent ÷ 0.60 to 0.70, plus equity) × propensity (≈ 10 to 15%) ÷ PMA share − supply

**Step 5. Penetration and capture benchmarks** [I]. These are industry rules of thumb used by NIC, appraisers and lenders.

- **Market penetration rate** = (existing + planned competitive units) ÷ age/income-qualified 75+ households.
  - **IL:** under 8 to 10% is underserved; 10 to 15% is typical of mature markets.
  - **AL:** under 5 to 6% is underserved; 6 to 10% is typical.
  - Nationally, NIC primary markets have about **10 to 12 total senior housing units per 100 people aged 75+**.
- **Project capture rate** = project units ÷ (unmet qualified demand in the PMA).
  - Lenders want **under 10 to 15%** for AL/MC and under 15 to 20% for IL. Above 25% is a red flag.
- **Absorption:** 2 to 4 units/month for AL and 3 to 6 for IL. At current NIC absorption of 3.5 to 4.5%/yr [V], lease-up is faster in the supply-constrained Northeast.

**For town approval** (Ben’s point that the town has to approve). NY, NJ and CT municipalities usually rule through a special permit or senior-housing overlay zone, and many ask for a **needs/market study plus a fiscal-impact study**. Senior housing generates no schoolchildren and pays taxes or PILOT, which is the strongest argument to a board. Pair the penetration and capture analysis with local data from section 6 and the county CSV: the count of 75+ residents, 65+ householder income and home values. For AL with a Medicaid or affordable component, NY ALP and NJ CN conditions add a state-level need test (section 7).

## 6. County screen: highlights from `county_markets.csv`

Data notes: 75+ population is from ACS 2019-23 (CT from ACS 2017-21). Median 65+ household income is ACS 2020-24 B19049. Median home values are ACS 2020-24 QuickFacts. All are [V] or [V-2].

- **Largest 75+ bases:** Queens 166k, Kings 164k, New York 131k, Suffolk 113k, Nassau 107k, Bronx 84k, Westchester 78k, Bergen 74k, Hartford 66k, Fairfield 66k, Ocean 66k.
- **Highest 65+ householder income:**

| County / region | 65+ income | Median home value |
|---|---|---|
| Nassau | $100,301 | $684,700 |
| Fairfield / Western CT planning region | $92,472 | $652,900 |
| Hunterdon | $92,323 | |
| Somerset | $92,278 | |
| Morris | $88,443 | |
| Suffolk | $87,077 | |
| Sussex | $84,440 | |
| Rockland | $82,999 | |
| Bergen | $82,484 | |
| Putnam | $82,122 | |
| Monmouth | $82,095 | $606,100 |
| Westchester | $80,660 | $663,200 |

- **Town-level 65+ household income** (ACS 2020-24, incomebyzipcode.com) [V-2]:
  - **NY:** Scarsdale $250,001+ (top-coded); New Castle (Chappaqua) $162,601; Ardsley $156,860; Yorktown $113,529; Harrison $104,545; Bedford $96,810; Greenburgh $96,827; Mamaroneck Town $98,486; North Hempstead $112,010 (Manhasset ZIP $162,031, Flower Hill $162,917); Garden City $114,375; Huntington Town $107,063; Smithtown $89,514; Clarkstown $96,750.
  - **CT:** Greenwich $134,990; Westport $130,833; Ridgefield $105,725; Fairfield $103,653; Madison $104,719; West Hartford $80,074.
  - **NJ:** Ridgewood $160,181; Leonia $112,000; Livingston $132,875; Harding $178,750; Morris Twp $136,250; Chatham Twp $112,930; Florham Park $115,950; Morristown $92,031; Summit $91,932; Berkeley Heights $122,712; Bernards $97,188; Bridgewater $97,279; Princeton $169,286; West Windsor $134,028; Middletown $83,028.
- **Weak rent support** (65+ income under $60,000, or low values with rents under $6,000): Bronx, Kings, Hudson and New York County at the median. Manhattan’s high-wealth pockets are hidden by the median. Sullivan and Greene also fall here, and much of Orange, Ulster, Ocean and Camden. Ocean has a huge 75+ base (66k) but $62,752 income and $398,000 values: a volume and affordable market, not 6.5% YOC Class A.

## 7. Regulatory overlay

**New York**
- **Nursing homes (RHCF):** full Certificate of Need under PHL Article 28, reviewed by DOH and approved by PHHPC, with a public-need methodology (10 NYCRR 709.3). New beds are rarely approved in the NYC region, so growth usually comes by **acquiring or decertifying existing beds**. [I; DOH CON page confirms nursing homes are under CON: https://www.health.ny.gov/facilities/cons/ [V]]
- **AL:** an Adult Care Facility license (adult home or enriched housing, SSL Article 7), with establishment approved by PHHPC on character, competence and financial feasibility. On top of that, **ALR / Enhanced ALR (aging in place) / Special Needs ALR (dementia)** certification under PHL Article 46-B. Private-pay ACF/ALR has **no bed-need CON test** but is a 9 to 18 month PHHPC process. **ALP** (Medicaid AL) beds are awarded by DOH solicitation against need. [I]
- **CCRC/LPC** (RiverSpring-style campus with an entrance fee): PHL Articles 46/46-A, approved by the CCRC Council (DOH/DFS). An SNF component brings in Article 28. [I]
- **IL** is unlicensed: zoning only.

**New Jersey**
- **CN:** long-term care (nursing home) beds need a **full-review Certificate of Need**. **New assisted living facilities go through expedited CN review** (N.J.A.C. 8:33, decided by the Deputy Commissioner). [V] https://www.nj.gov/health/healthfacilities/certificate-need/
- **AL conditions:** AL is licensed under N.J.A.C. 8:36. CN approvals for AL have historically carried a **Medicaid-occupancy commitment of about 10%** within three years of licensure [I; confirm against current rule].
- **CCRC:** registered with DCA under the Continuing Care Retirement Community Regulation and Financial Disclosure Act [I].

**Connecticut**
- **Nursing homes:** a long-standing **moratorium on new nursing home beds** (CGS §17b-354, administered by DSS), with narrow exceptions, so SNF growth means buying beds. Other CON is handled by the Office of Health Strategy. [I]
- **AL:** a **Managed Residential Community plus a DPH-licensed Assisted Living Services Agency** (ALSA). **No CON**, which is the main regulatory advantage of Fairfield County.
- **CCRC:** registration and disclosure with DSS [I].

**Implication.** The fastest paths are CT AL/MC (no CON) and NY/NJ IL plus private-pay AL/MC. Copying RiverSpring’s skilled-nursing anchor means buying an existing licensed nursing home and repositioning or redeveloping the site. That is the classic RiverSpring/Hebrew Home strategy: build a campus around existing beds.

## 8. Top 12 submarkets (town clusters)

Ranking criteria, in order:
1. Rent support: 65+ income above $95,000 and home values above $600,000, so equity-qualified buyers can pay $9,000+ AL or $6,500+ IL.
2. A demonstrated $8,500 to $12,500 rent ceiling at existing communities.
3. Depth of the 75+ base within 10 miles.
4. A supply gap: aging pre-2000 stock and few or no new openings, in a metro already at 91% or more.
5. Drive time and entitlement path.

Supply-gap calls are [I] until a NIC MAP or rate-shop pull confirms competitive inventory per PMA.

| # | Submarket (towns) | Why |
|---|---|---|
| 1 | **Central/North Westchester: New Castle (Chappaqua), Bedford, Mount Kisco, Pleasantville, Yorktown, Briarcliff** | 65+ income $97,000 to $163,000; county 75+ base 78k; Club at Briarcliff $9,555 and Benchmark at Mount Pleasant $9,275 (its own page, Dec 24, 2026) set the ceiling; 40 to 55 min to Midtown; much of the stock is older Atria product ($6,700 to $8,400). Closest analog to RiverSpring’s Riverdale demographic. |
| 2 | **Scarsdale / Greenburgh / Ardsley / Hartsdale / Edgemont** | 65+ income: Scarsdale $250,001+ (the Census reporting cap), Ardsley $156,860, Greenburgh $96,827; Sunrise of Scarsdale starts at $12,900 for a one-bedroom ($11,100 studio). Land is scarce and expensive, so target redevelopment of institutional sites (churches, office parks). |
| 3 | **Greenwich / Stamford / Darien / New Canaan** | Greenwich 65+ income $134,990; Western CT planning region home value $652,900; Atria and Maplewood Darien at $8,300 to $8,550; **no certificate of need (CON) for AL in CT**; 45 to 60 min to Midtown. |
| 4 | **Westport / Fairfield / Wilton / Weston / Redding / Ridgefield** | 65+ income: Westport $130,833, Fairfield $103,653, Ridgefield $105,725; Sturges Ridge $11,560 (one-bedroom) and Meadow Ridge $12,850 (directory) prove the top of the market; 65 to 85 min. |
| 5 | **Morris “golden triangle”: Morristown, Morris Twp, Madison, Chatham, Florham Park, Harding, Mendham** | 65+ income $92,000 to $211,000; one-bedrooms at Sunrise Madison $9,400, Mountain Lakes $8,100; county 75+ 39.8k; 45 to 60 min. New Jersey reviews the AL certificate of need (CN) on an expedited track. |
| 6 | **North Shore Nassau: Manhasset, Great Neck, Port Washington, Roslyn, Flower Hill** | North Hempstead 65+ income $112,010 (Manhasset ZIP $162,031); Nassau’s 75+ base of 107k is the deepest affluent base in the band; existing Great Neck Atrias at only $6,100 to $6,600 point to aged product and a Class A gap; 40 to 50 min. |
| 7 | **Central Nassau / Garden City / Jericho / Woodbury / Syosset / Plainview** | Garden City 65+ income $114,375; Orchard Estate Woodbury $9,050, Sunrise Plainview $8,755; 81.9% homeownership rate and $684,700 values give strong equity qualification. |
| 8 | **Huntington / Dix Hills / Cold Spring Harbor / Smithtown (NW Suffolk)** | Huntington Town 65+ income $107,063 (11743 ZIP $133,914); Sunrise Huntington $9,029, Dix Hills $8,086; Suffolk’s 75+ base of 113k is the largest suburban one; 60 to 75 min. |
| 9 | **NW Bergen: Ridgewood, Saddle River, Franklin Lakes, Wyckoff, Ho-Ho-Kus, Allendale** | Ridgewood 65+ income $160,181; Sunrise Franklin Lakes $8,907; Bergen 75+ base 73.9k; 35 to 45 min. A mid-$5,000s Sunrise cluster elsewhere in Bergen means pricing must be justified by product. |
| 10 | **West Essex + Summit corridor: Livingston, Millburn/Short Hills, Montclair, Summit, New Providence, Berkeley Heights** | 65+ income: Livingston $132,875, Berkeley Heights $122,712, Summit $91,932; Sunrise Livingston $9,400 (one-bedroom), Montclair $11,250 (directory); 30 to 45 min. |
| 11 | **Somerset Hills: Bernards (Basking Ridge), Bedminster, Bridgewater, Far Hills, Warren, plus Hunterdon’s Readington** | Somerset and Hunterdon 65+ income about $92,000, county median household income above $140,000, 74 to 85% homeownership rates; Sunrise Bridgewater $9,394, Delaney $8,700; 55 to 65 min. Land is cheaper than in Bergen or Westchester, which helps YOC. |
| 12 | **Two River Monmouth: Rumson, Fair Haven, Holmdel, Middletown, Red Bank, Shrewsbury** | Monmouth 65+ income $82,095 (Middletown $83,028, higher in Rumson and Holmdel [I]); $606,100 values; Sunrise Shrewsbury $9,424; 48k aged 75+; 60 to 75 min. |

**Watch list**
- **Princeton / West Windsor / Hopewell / Montgomery:** 65+ income $110,000 to $169,000, but listed Mercer AL rents are only $4,500 to $7,800. Rent upside is unproven, and the area is 80 min out.
- **Clarkstown / New City (Rockland):** 65+ income $96,750, but Sunrise New City is at $7,296.
- **Madison / Guilford, CT shoreline:** 65+ income $104,719 and about 2 hr out.
- **West Hartford / Avon / Farmington:** River Ridge at Avon is $8,745, but the drive is over 2 hr and Capitol planning region 65+ income is $66,388.
- **Northern Putnam / Carmel:** high homeownership rate (83.8%) but a small base (7.3k aged 75+).
- **Dutchess and Ulster** fail the rent test today. Pursue them only with very low land cost or an affordable or Assisted Living Program structure.

**Avoid for a 6.5% YOC private-pay program:** the Bronx, Brooklyn and Hudson medians, unless there is a RiverSpring-style nonprofit, mission or Medicaid strategy. Also Sullivan, Greene, Columbia, Windham, Ocean (Class A) and Camden.

## 9. Next steps to close the data gaps
1. **NIC MAP (or CBRE/JLL) PMA pulls** for the 12 clusters: existing IL, AL, and MC units by year built, occupancy, asking rents, and pipeline, giving penetration and capture per section 5.
2. **Census tract tables** still to pull: B19037 (income by age of householder), B25007 (ownership by age), and B01001 for 2019 and 2024, which gives exact 75+ growth by tract.
3. **CareScout metro data** from the interactive tool (Bridgeport-Stamford, New Haven, Hartford, Norwich, Trenton, Kingston, Poughkeepsie, and NYC metro).
4. **Rate shop** 3 to 5 comps per cluster for all-in AL, MC, and IL rents including care levels.
5. **Zoning screen** per town for a senior-housing overlay or special-permit path, and any recent approvals or denials.
