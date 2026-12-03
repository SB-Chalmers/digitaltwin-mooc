# Capstone 1 starter kit: your ontology

**Released:** week 5 · **Due:** end of week 6 · **Weight:** 25% · **Learning outcomes:** LO7, MLO5.2

You'll design **version one** of an ontology for a digital twin of a system you choose. This kit has the template, a filled-in example (Lab 3, from the videos), notes on how it's graded, and the mistakes we see most. The template follows the five steps from video 5.3 (and videos C1.1 and C1.2), and the grading follows the template.


## Where to start

Write your process down in one sentence, then your five questions. The concepts usually come out of the questions. Post your process and a first sketch in the Module 5 forum in week 5, so you get feedback early.

**Examples of a process.** A process is something the system does that you can measure:

- Keeping the labs safe and comfortable (the Lab 3 example)
- Getting materials to a building site when they're needed
- Spotting damage on a bridge before it becomes dangerous
- Keeping a new design within its energy target as the design changes

**Format.** One PDF, two to four pages. Draw the diagram in any tool (PowerPoint, draw.io, Miro) or hand in a clear photo of a hand drawing. Readable matters more than polished.

---

## Other good topics

You don't have to pick a building in use. These work well too:

- **A construction site:** planned against actual, for example a weekly scan compared with the design BIM.
- **A bridge:** structural monitoring, for example strain and deflection against what the design allows.
- **A design project:** a design-stage performance twin, for example checking a proposed façade against measured weather and use.
- **A district under development:** like the Malmö Generate District that Navid works on (Module 6): what the twin should know before anyone moves in.

---

## 1. The template

Copy this and fill it in. Two to four pages is plenty.

**1. System and process** *(system description, 20%)*
- The system you're twinning, in two or three sentences. Where is it, who uses it, who would build the twin?
- **One process** the twin supports: what it achieves, who and what is involved.
- **How you know it's working:** one performance measure, with a unit.

**2. Competency questions** *(feeds ontology completeness)*
- Five questions the twin must answer for that process. Make them specific enough to check.

**3. Classes and relations** *(ontology completeness and coherence, 40%)*

| Class | One-line definition | Where its data comes from | Reused from |
|---|---|---|---|
| ... | ... | ... | (e.g. brick:AHU, or "own") |

| Relation | From → to | Cardinality | Read it as a sentence |
|---|---|---|---|
| ... | ... | ... | ... |

Include the process itself as a class, with its measure as an attribute.

**4. ERD** *(ERD quality and notation, 25%)*
- Boxes for classes, named lines for relations, cardinality at both ends, key attributes inside the boxes. Any tool: draw.io, Miro, PowerPoint, or a clear photo of a hand drawing.

**5. Check and justify** *(justification, 15%)*
- Go through your five questions: which classes and relations answer each one? If one can't be answered, fix the ontology or the question.
- Which published ontologies did you reuse (BOT, Brick, SOSA, RealEstateCore, IFC, CityGML...), and why? What did you model yourself, and why?
- What would version two add?

---

## 2. Example: keep full rooms comfortable (Lab 3)

**1. System and process.** The chemistry building on a 20-building university campus. The twin is built by the university's digital team and used by facility management. Process: *keep full rooms comfortable*. It involves the rooms, the people booked into them and the air handlers that supply them. **Measure:** hours over 24 °C while occupied, per room per month.

**2. Competency questions.**
1. Which rooms were over 24 °C while occupied this week, and for how many hours?
2. Is Lab 3 booked this afternoon, and for how many people?
3. Which complaints are about Lab 3, and when were they made?
4. Which air handler supplies Lab 3, and what's its schedule?
5. Which rooms that can be booked have no working temperature sensor?

**3. Classes and relations.**

| Class | Definition | Data from | Reused from |
|---|---|---|---|
| ComfortProcess | Keeping an occupied room within its comfort limit | Defined by facility management | own |
| Room | A space people can use or book | BIM (IfcSpace) | bot:Space / brick:Room |
| Booking | A reservation of a room for a time and a number of people | Booking system | rec:Booking (RealEstateCore) |
| Complaint | A report from an occupant that something is wrong in a room | Campus app | own |
| Sensor | A device that measures a quantity in a room | BMS | brick:Temperature_Sensor |
| Observation | One measured value at one time | BMS | sosa:Observation |
| AirHandler | A unit that supplies air to rooms | BIM, BMS | brick:AHU |

| Relation | From → to | Cardinality | Sentence |
|---|---|---|---|
| keepsComfortable | ComfortProcess → Room | 1 → many | The comfort process keeps a room comfortable |
| isFor | Booking → Room | many → 1 | A booking is for one room |
| isAbout | Complaint → Room | many → 1 | A complaint is about one room |
| hasSensor | Room → Sensor | 1 → many | A room has sensors |
| makes | Sensor → Observation | 1 → many | A sensor makes observations |
| supplies | AirHandler → Room | 1 → many | An air handler supplies rooms |
| involves | ComfortProcess → AirHandler, Booking | 1 → many | The process involves the air handler and the bookings |

**4. ERD.**

```mermaid
erDiagram
    ComfortProcess ||--o{ Room : keepsComfortable
    ComfortProcess ||--o{ AirHandler : involves
    AirHandler ||--o{ Room : supplies
    Room ||--o{ Booking : "is booked by"
    Room ||--o{ Complaint : "is subject of"
    Room ||--o{ Sensor : hasSensor
    Sensor ||--o{ Observation : makes
    ComfortProcess {
        float hoursOver24WhileOccupied
    }
    Booking {
        datetime start
        datetime end
        int people
    }
    Complaint {
        datetime time
        string issue
    }
    Observation {
        datetime time
        float value
    }
```

**5. Check and justify.** Question 1 joins Observation (value, time) with Booking (start, end) through Room. Question 5 is the rule "every bookable room has a working temperature sensor". Room, Sensor, Observation, AirHandler and Booking are reused from BOT, Brick, SOSA and RealEstateCore, so other campus systems already understand them. Complaint and ComfortProcess are our own, because they're specific to this problem. Complaints store the room, time and issue, not the person. Version two: air quality (CO₂ sensors) and the "find a room" process.

## 3. Model answer for the guided exercise: find a room that suits you

**Questions.** Which rooms are free this afternoon? Which of them are under 24 °C now? Which are quiet study spaces?
**Classes.** Room (with a type: lab, study space, lecture room, and a quiet flag), Booking, Sensor, Observation. Most of it is reused from the comfort process; the only new thing is the room type.
**What to notice.** The two processes share Room, Sensor and Observation. That's why you design them in one ontology, and why the campus assistant in video 5.7 can answer the student's question.

---

## 4. How it's graded

| Criterion | Weight | Strong | Weak |
|---|---|---|---|
| System description | 20% | One clear process with a measurable outcome; it's obvious who uses the twin | A list of everything in the system; no process or measure |
| Ontology completeness and coherence | 40% | Every competency question can be answered; classes are distinct, defined and connected; the process is a class | Classes that answer none of the questions; duplicates; islands with no relations |
| ERD quality and notation | 25% | Named relations, cardinality at both ends, readable names, key attributes | Unlabelled lines; no cardinality; names like "Table1" or "data" |
| Justification | 15% | Explains what was reused and why, and what was modelled from scratch; names version two | No reasons; no mention of existing ontologies |

## 5. Common mistakes

1. **An asset list with no process.** Rooms, sensors, pumps, but nothing about what the twin is *for*.
2. **Tables copied in as classes.** The ontology mirrors one system's database.
3. **Vague names.** "Data", "Info", "Object", "rel".
4. **No cardinality.** Can a booking be for two rooms? Say so.
5. **Trying to model everything.** Five well-chosen classes beat fifty. It's version one.
6. **Classes with no data source.** If nothing can fill it, ask whether the twin needs it.
7. **Personal data you don't need.** Store what the process needs, not who.

---

*Version 1 · 31 October 2026*
