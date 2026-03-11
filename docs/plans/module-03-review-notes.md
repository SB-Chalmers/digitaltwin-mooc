# Module 03 – Review Notes

**Date:** 2026-03-04  
**Context:** Cross-module consistency audit flagged three items in Module 03 that need attention.

---

## 1. Script header: wrong module count and missing presenter

**File:** `modules/module-03/script.md`, lines 4 and 6

Current:
```
Module: 3 of 6
Presenter: [TBD]
```

All other module scripts say **"X of 7"** and list **"Sanjay"** as presenter. Update to match – or to the correct presenter name if someone else is recording this module.

---

## 2. Script ending previews the wrong module

**File:** `modules/module-03/script.md`, lines 226–260

The closing section says the next module is **"Module 4: Ontologies & Data Integration"** and references ontologies, semantic models, linked data, and knowledge graphs. Per the syllabus, Module 4 is actually **"Spatial Data & Multi-Scale Digital Twins"** (GATE Institute). Ontologies are covered in **Module 5**.

Affected lines:

- **Line 226:** _"That's exactly what Module 4 will address."_
- **Line 250:** _Visual: Module 4 preview slide – "Module 4: Ontologies & Data Integration"_
- **Line 252:** _"Module 4 dives into **ontologies and semantic models**"_ (×3 references)
- **Line 258:** _"I'll see you in Module 4, where we tackle the data structures…"_
- **Line 260:** _Visual: End screen … preview link to Module 4_

These should be updated to preview Module 4's actual content (spatial data, geospatial fundamentals, CityGML, BIM–GIS integration, multi-scale considerations) – or simply point to "the next module" without specifying content if Module 4's script isn't finalised yet.

---

## 3. No slides file exists

**Directory:** `modules/module-03/slides/`

Only a `README.md` is present – there is no `slides.md`. Every other module (01, 02, 05) has a complete Marp slide deck. This will need to be created before the module can be built with `./build-slides.sh`.

---

## Notes

These items were identified during a full cross-module audit for terminology consistency, framework alignment, referencing accuracy, and pedagogical cohesion. All other Module 03 content (quiz questions, readings) is consistent with the rest of the course.
