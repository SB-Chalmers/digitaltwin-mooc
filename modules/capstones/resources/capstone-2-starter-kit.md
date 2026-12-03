# Capstone 2 starter kit: your project specification

**Released:** week 6 · **Due:** end of week 7 · **Weight:** 30% · **Learning outcomes:** LO4, LO5, LO6, LO8 (and LO9 if your twin uses AI), MLO6.3

You'll write the specification for a digital twin project: something an owner could fund, a developer could build and a facility team could run. This kit has the template, a filled-in example (Alex's campus, from the videos), how it's graded, and the mistakes we see most. The template follows the six questions from video C2.1, and the grading follows the template.

Pick a real problem you know, from your work if you can. A building, a bridge, a campus, a district or a network all work. Smaller and specific beats large and vague.


## Where to start

Finish Capstone 1 first. You can build on the system you chose there: you already have its process, its questions and its data. Then start with the why: write down the problem in a few sentences, and who has it. The rest follows from there.

**Format.** One PDF, four to six pages plus your roadmap. Diagrams in any tool.

---

## Other good topics

You don't have to pick a building in use. These work well too:

- **A construction site:** a contractor who wants to compare progress on site with the plan, every week (for example a weekly scan against the design BIM).
- **A bridge:** structural monitoring, for example strain and deflection against what the design allows.
- **A design project:** a design-stage performance twin, for example checking a proposed façade against measured weather and use.
- **A district under development:** like the Malmö Generate District that Navid works on (Module 6): what the twin should know before anyone moves in.

---

## 1. The template

Copy this and fill it in. Four to six pages is plenty, plus your roadmap.

**1. Why** *(problem definition and value, 20%) · Modules 1 and 6*
- The problem, in two or three sentences: what goes wrong today, and for whom.
- The use case: which decision or process the twin will support.
- The value: what gets better, and **at least one measure** you could track (energy, downtime, hours out of comfort, time saved).
- Why a twin, and not something simpler? Say which you're building first: a model, a shadow or a twin (Module 1).

**2. Who** *(feeds team and resources)* · Modules 1, 4 and 6
- Who uses it, who builds it, who owns and funds it, who lives or works with it, and who outside your organisation asks things of it.

**3. What** *(technology selection and justification, 20%) · Modules 3, 4 and 5*
- The stack, layer by layer: sense, connect, store, model and analyse, see and act. For each layer, what you'd use and **why** (fit with what's already there, open formats, cost).
- Which standards you rely on (for example IFC, CityGML, an OGC service, BOT or Brick).
- **AI paragraph** (if any AI component): what it does, its level of autonomy (inform, recommend, act with approval, act alone, Module 7), who is accountable, and whether it runs in the cloud or locally.

**4. Data** *(data requirements analysis, 20%) · Modules 3, 4 and 5*

| Data | Kind (live, static, event) | Source and owner | Scale and update rate | Quality check |
|---|---|---|---|---|
| ... | ... | ... | ... | ... |

- Which scale does each question need (Module 4's five scale questions)?
- What personal data could come in, and what do you leave out?
- What, if anything, would you share outside, and on what terms (Module 6)?

**5. Roles** *(team and resource planning, 20%) · Module 6*
- Who owns the twin, who runs it, who builds and updates it, who is in the loop. Name roles, not people.
- Rough resources: people's time, hardware, software, and the ongoing cost of keeping the twin up to date.

**6. Plan** *(feeds team and resources, and feasibility) · Module 6*
- Your roadmap from video 6.5 (template on the course page): three to five phases, each with a goal, a gate and who joins.
- Mark the phase where the twin starts acting on the physical asset, and who signs that off.

**Overall feasibility and coherence (20%)** is graded across the whole document: do the six sections fit together, and could this actually be done?

---

## 2. Example: the campus twin (condensed)

**1. Why.** The chemistry building's ventilation fails without warning, Lab 3 overheats when it's booked full, and the building uses about 410 kWh/m² a year, three times the campus median. The twin supports two decisions: when to service AHU-2, and how to run the labs' ventilation at night and in the holidays without compromising fume cupboard safety. **Measures:** unplanned AHU-2 failures per year; hours over 24 °C while occupied; night and holiday energy. A BMS dashboard (a shadow) already exists; the step to a twin is the safe link back to the ventilation schedules.

**2. Who.** Alex (facility manager) uses it. Sam (digital twin developer) builds it. The property owner owns and funds it. Lab users and the safety officer live with its decisions. Robin (city energy planner) asks for hourly heat demand per building.

**3. What.**

| Layer | Choice | Why |
|---|---|---|
| Sense | ~20 calibrated points on AHU-2 and Labs 1–6, plus occupancy | Calibrate before anything is trained on the data |
| Connect | Edge gateway reading BACnet, sending MQTT/JSON; fume cupboard alarms stay on site | Urgent, offline-safe logic belongs at the edge |
| Store | Cloud time series next to the BIM and maintenance log | Shared, big and slow work goes to the cloud |
| Model and analyse | Twin graph with an ontology (BOT, Brick, SOSA, RealEstateCore); anomaly model on the fan | The graph knows what serves what; reuse lowers the cost of the next building |
| See and act | Alex's dashboard and 3D view; schedules back to the BMS | The loop closes through the schedules |

**AI paragraph.** An anomaly model watches AHU-2's vibration and *recommends* a service (level 2). Night schedules are *acted on with approval* (level 3): Alex approves, the safety officer signs off the rules for Labs 2 and 5. A local model answers plain-language questions through the ontology; no AI writes to the BMS on its own. Alex is accountable for each approved change, and every recommendation is logged.

**4. Data.**

| Data | Kind | Source and owner | Scale and rate | Quality check |
|---|---|---|---|---|
| Temperatures, airflow, vibration | Live | BMS (facilities) | Room/unit, every minute; vibration every second | Calibration, completeness, timeliness |
| Rooms, equipment, what serves what | Static | BIM 2019 + survey (facilities) | Building, on change | Provenance; checked on site |
| Services, complaints | Event | Maintenance log, campus app | As they happen | Consistency; complaints keep room and time, not the person |
| Heat demand for the city | Live, aggregated | Heat meters (facilities) | Per building, hourly | Shared through the city's data space, aggregated only |

**5. Roles.** Owner: the university (the property owner). Runs it: Alex. Builds and updates it: Sam, with an ontology steward from roll-out. In the loop: the BMS contractor, the safety officer, Robin (data only).

**6. Plan.** Define (gate: named owner and budget) → Shadow, read-only (gate: data passes the quality checks) → Close the loop on holiday schedules (gate: safety officer's signature) → Roll out to 19 buildings (gate: cost per twin falling) → Federate with the city (gate: usage rules agreed).

**If the campus project started at the 2035 refit instead.** Why: size the new wing's exhaust and heating from seven years of measured loads, and hand over a twin that's already right. Who: the design team and the contractor join Sam; Alex takes over at handover. Plan: a design twin (2033–2034), a construction twin with weekly scan-vs-BIM checks (2035), and the handover as the gate into operation.

---

## 3. How it's graded

| Criterion | Weight | Strong | Weak |
|---|---|---|---|
| Problem definition and value | 20% | A specific problem and decision; at least one measure; says why a simpler solution isn't enough | "A digital twin of the building" with no problem; benefits nobody could measure |
| Technology selection and justification | 20% | Every layer covered, each choice justified by the job, fit and open formats; any AI has a level of autonomy and an accountable person | A product list; no reasons; one vendor for everything; AI that acts with nobody accountable |
| Data requirements | 20% | Each data set has a kind, owner, scale and rate that fit the question, and a quality check; personal data handled | "We'll use all the data"; one scale for every question; no owners or checks |
| Team and resources | 20% | Owner, runner, builder and in-the-loop roles named for every phase; ongoing costs included | Only the build team; no owner; no thought for who keeps it up to date |
| Overall feasibility and coherence | 20% | The six sections fit together; the roadmap starts small, with gates, and could be done | Sections that contradict each other; everything in phase one |

## 4. Common mistakes

1. **Starting from a product.** "We'll buy platform X" before saying what problem it solves.
2. **Value with no measure.** If nothing could tell you it worked, it's a hope, not a value proposition.
3. **One scale for everything.** Second-by-second data for a question that needs one number a month, or the reverse.
4. **AI with no owner.** Say how far it may decide, and who answers for it.
5. **No roles after go-live.** Who updates the twin when the building changes?
6. **A big-bang roadmap.** Twenty buildings in phase one, no gates, no named owner.

## 5. Before you hand it in: the future-proofing checklist (Module 7)

- [ ] **Data flows:** you know whether you're building a model, a shadow or a twin, and what it takes to go further (M1)
- [ ] **Standards:** you name things precisely and use open standards (M2, M4)
- [ ] **Data quality:** sensors are calibrated, data is validated before anything is built on it (M3)
- [ ] **Scale:** the scale fits the question (M4)
- [ ] **Ontology:** what the twin knows is described in an ontology, not hard-coded in one app (M5)
- [ ] **People:** there's a roadmap and named owners (M6)
- [ ] **AI:** the AI model can be swapped, its level of autonomy is chosen on purpose, and a person is accountable (M7)
- [ ] **Policy:** you store what the EPBD, the logbook and the passport will ask for (M7)

---

*Version 1 · 31 October 2026*
