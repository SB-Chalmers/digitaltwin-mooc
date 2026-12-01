# Module 7: Quizzes

Two quizzes, both written against the Module 7 learning outcomes and the v1 script. The graded quiz uses AEC scenarios rather than recall (see the assessment table in `SYLLABUS.md`).

| | Practice quiz | Graded quiz 7 |
|---|---|---|
| Questions | 5 multiple choice | 5 multiple choice, drawn from a pool of 10 |
| Counts towards the grade | No | Yes (part of the 40% for module quizzes) |
| Attempts | Unlimited | Up to 3 |
| Feedback | Explanation after each answer | Score after each attempt; explanations after the last attempt |

**How the graded pool works.** Each graded slot (G1 to G5) has two versions, a and b, that test the same outcome at the same level with a different scenario. Each attempt draws one version per slot, so a learner sees five questions and the attempts differ. Don't shuffle the answer options: the explanations refer to them by letter, and the correct letters are already balanced across the pool. When a question asks for the negative or the opposite (not, least, on site rather than in the cloud), that word is in bold so it can't be missed.

**Learning outcomes**
- MLO7.1: Explain how open technologies, falling costs and EU policy affect how a digital twin should be future-proofed (supports LO3, LO5)
- 🤖 MLO7.2: Evaluate the benefits and risks of using LLMs in a digital twin, including how far AI should decide, cloud versus local models, accountability and cost (supports LO9)

---

## Practice quiz (ungraded)

### P1. Why the AI could answer (MLO7.2 · Understand)

**Alex asks the campus twin "What did AHU-2 do last night?" and gets a correct answer. What made that possible?**

A) The size of the language model
B) A detailed 3D model of the chemistry building, its plant room and ducts
C) Clean sensor data and an ontology saying what AHU-2 is and serves
D) A fast internet connection

**Answer: C.** The AI is only as good as the twin under it: good data (Module 3) and an ontology (Module 5). Without them it still answers, but it guesses.

### P2. Security (MLO7.2 · Apply)

**Sam, who builds the campus twin, wants to give an AI agent access to the building management system. Which is the best starting point?**

A) Read access, and proposing changes that a person approves
B) Full admin access, so it can fix anything
C) No access at all, ever
D) Full access, but only at night when nobody is in the building

**Answer: A.** Give an agent no more access than you'd give a new employee in their first week: let it read and propose, and keep write access behind a person until you trust it for that task.

### P3. Tokens (MLO7.2 · Understand)

**A twin asks a cloud LLM to check every one of 200 temperature sensors every minute and say whether each reading is above a threshold. What's the main problem?**

A) LLMs can't read numbers
B) The sensors will stop working
C) Cloud LLMs aren't allowed to read sensor data under the EU AI Act
D) Each call costs money and energy, for a job a rule does for free

**Answer: D.** Use an LLM where you need language or judgement, and plain code and rules everywhere else.

### P4. The Data Act (MLO7.1 · Understand)

**The manufacturer of the campus's new heat pumps keeps their operating data in its own cloud and offers it back only as a paid dashboard. What does the EU Data Act change?**

A) Nothing: the data belongs to the manufacturer
B) The university has a right to that data and can share it
C) The manufacturer must delete the data after a year of operation
D) It bans connected devices in public buildings

**Answer: B.** The Data Act gives users the right to the data their connected devices produce, and to share it with someone else. It also makes it easier to switch cloud providers, which makes it a law against vendor lock-in.

### P5. The logbook (MLO7.1 · Remember)

**What is a digital building logbook, as the revised EPBD uses the term?**

A) One place for a building's relevant data throughout its life
B) A diary kept by the facility manager
C) A 3D model handed over to the owner when construction is complete
D) An archive of energy bills

**Answer: A.** It's a common repository for building data over its whole life, which is close to what a twin holds.

---

## Graded quiz 7 (pool of 10, five drawn per attempt)

### G1a. Choosing the level (MLO7.2 · Evaluate)

**An AI on the campus twin can adjust (1) the corridor lighting schedule and (2) the night ventilation in a lab building with fume cupboards. Which setup is most appropriate?**

A) Let it act alone on both, because it is faster
B) Act alone on the lighting; act with approval on the lab ventilation
C) Let it only inform on both, because AI can't be trusted
D) Let it act alone on the ventilation, and only recommend on the lighting

**Answer: B.** The level of autonomy follows the risk. A wrong lighting schedule is an inconvenience; a wrong ventilation schedule in a lab with fume cupboards is a safety problem, so a person signs off.

### G1b. Exam week (MLO7.2 · Evaluate)

**An AI on the campus twin could (1) flag rooms where the bookings and the measured occupancy don't match, and (2) change the heating setpoints across the chemistry building during exam week. Which setup is most appropriate?**

A) Let it act alone on both, since both can be undone
B) Let it only inform on both, since exams are sensitive
C) Let it act alone on the setpoints, and only inform on the bookings
D) Inform on the bookings; act with approval on the setpoints

**Answer: D.** Flagging a mismatch only informs people, so there's little risk. Changing the heating in a lab building during exams affects safety and comfort for many people, so a person approves it.

### G2a. Accountability (MLO7.2 · Evaluate)

**After an AI-recommended change, a lab overheats. Which setup makes it easiest to say who is accountable and why it happened?**

A) The AI made the change, so the AI is responsible
B) The software vendor is always responsible
C) A named person approved it, and the system logged what it advised and why
D) Nobody, because the AI acted within the limits that the facility team set for it

**Answer: C.** Accountability needs a person who owns the decision and a record of what the AI suggested and on what basis. "The AI did it" is not an answer, legally or practically.

### G2b. Writing the rules (MLO7.2 · Evaluate)

**The university is writing the rules for an AI that adjusts lab ventilation with approval. Which line belongs in them?**

A) "The AI vendor is accountable for every change."
B) "A named person approves each change; the AI's advice and reasons are logged."
C) "Changes are accepted automatically whenever the AI is more than 90% confident."
D) "Logs are deleted after 24 hours to protect privacy."

**Answer: B.** A named person owns each decision, and a log shows what the AI suggested and why. A confidence threshold (C) quietly turns "act with approval" into "act alone", and deleting the logs (D) removes the record accountability depends on.

### G3a. A campus AI assistant (MLO7.2 · Evaluate)

**The university wants a campus AI assistant that answers about 5,000 questions a day from staff and students, using room bookings, occupancy and the twin's sensor data. Which setup best fits the advice in this module?**

A) A local open-weight model, plus a cloud model for rare tasks with no personal data
B) A cloud model for everything, because it's the most capable and needs no hardware on campus
C) A cloud model that checks every sensor reading every minute, so nothing is missed
D) No AI at all, because local models make mistakes

**Answer: A.** At that volume, and with data about people, running locally keeps the data on campus and the cost fixed, and nobody can retire the model under you. The cloud is still there for the occasional hard task. C spends tokens on what plain code does better; D ignores that every model makes mistakes, which is why it answers through the ontology and a person stays accountable.

### G3b. The alarm summaries (MLO7.2 · Evaluate)

**Sam's prototype sends every BMS alarm, about 3,000 a day, to a cloud LLM to write a one-line summary. The monthly bill is now higher than the BMS licence. What's the best fix?**

A) Switch to a larger cloud model that writes better and shorter summaries
B) Stop using AI altogether
C) Rules for routine alarms; only unusual ones go to the model
D) Ask the vendor for a discount and keep the setup

**Answer: C.** Use an LLM where you need language or judgement, and rules everywhere else. Most alarms are routine and a rule handles them for free; the model earns its cost on the few that need explaining.

### G4a. Future-proofing (MLO7.1 · Evaluate)

**Two campus twins cost about the same to build. Which one will be easiest to keep useful for twenty years?**

A) One with open standards, an ontology and parts that can each be replaced
B) One on a single vendor's closed platform, with the vendor's AI built into it
C) One with the most detailed 3D geometry
D) One built entirely with AI-generated code that no one on the team has reviewed

**Answer: A.** Technology changes fast. What lasts is the data and the ontology describing it, so make every other layer swappable. B is locked in, C confuses detail with value, D can't be maintained.

### G4b. Where the descriptions live (MLO7.1 · Evaluate)

**Sam must decide where the twin's descriptions of the buildings (rooms, systems, what serves what) are kept. Which choice keeps them useful longest?**

A) In the current platform's own format, because it's fastest to set up today
B) In the 3D viewer's scene file, next to the geometry
C) In an ontology using open standards, kept separate from any one platform
D) Inside the AI assistant's prompt

**Answer: C.** The building descriptions are the part of the twin that lasts. Kept in open standards outside any one tool, they survive a change of platform, viewer or AI model. A, B and D tie them to one product.

### G5a. Filling the logbook (MLO7.1 · Apply)

**The 2035 lab refit is being designed and built. Under the EPBD's digital building logbook, when should the data about the refit go in?**

A) After handover, when the facility manager finally has time to enter it all
B) At demolition, when the building's whole life is finally known
C) Only when the building is sold or changes owner
D) During design and construction, by the design team and the contractor

**Answer: D.** The logbook is filled as the building is designed and built, by the people who make the decisions, not reconstructed afterwards. It's the handover rule from Module 2 written into policy: a refit isn't finished until the twin and the logbook are updated. A leaves the facility manager to rebuild data nobody wrote down; B and C come far too late.

### G5b. The AI Act (MLO7.1, MLO7.2 · Apply)

**The university wants an AI to adjust the lab ventilation by itself. What should it expect under the EU AI Act's risk-based approach?**

A) Nothing: the AI Act only covers chatbots and other AI that talks to the public
B) It may be high-risk, bringing duties like human oversight and logging
C) AI is banned from controlling buildings in the EU
D) It only applies if the model was trained in the EU

**Answer: B.** The higher the risk of the use, the stricter the rules. Ventilation in labs with fume cupboards is safety-critical, so expect to show human oversight, logs and documentation, which is what the earlier questions on autonomy and accountability set up.

---

*Quiz bank version 4 · 1 November 2026 (G5a now asks who fills the logbook during the refit) · graded pool of ten; answer letters balanced (see the quiz review)*
