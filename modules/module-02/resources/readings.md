# Module 2: Readings

About an hour of reading in total. The required readings support the three module learning outcomes. The optional ones are for anyone who wants to go deeper.

> **Before publishing:** check every link and DOI below, and how learners can get access. ISO/IEC 30173's terms and definitions can usually be read free on the ISO Online Browsing Platform. Check whether DIN SPEC 91607 is still a free download from DIN Media, and which sections to point learners to.

> **Numbering:** slides cite readings as "Reading 2.N" (the number below). Keep the numbers and the `ref` keys stable; the deck builds check every slide footnote against them.

## Required

**1. Model, shadow or twin, the source (MLO2.1)** <!-- ref: kritzinger2018 | Kritzinger et al. (2018) -->
Kritzinger, W., Karner, M., Traar, G., Henjes, J., & Sihn, W. (2018). Digital Twin in manufacturing: A categorical literature review and classification. *IFAC-PapersOnLine, 51*(11), 1016–1022. https://doi.org/10.1016/j.ifacol.2018.08.474
Read Section 2 (the three definitions) and look at how the reviewed papers were sorted. It's about factories: think about what the same split looks like for a building. *About 20 minutes.*

**2. The maturity ladder (MLO2.1)** <!-- ref: klar2024 | Klar et al. (2024) -->
Klar, R., Arvidsson, N., & Angelakis, V. (2024). Digital twins' maturity: The need for interoperability. *IEEE Systems Journal, 18*(1), 713–724. https://doi.org/10.1109/JSYST.2023.3340422
Read the description of the six levels and one of the case examples (ports, cities or supply chains). Where would Alex's BMS dashboard sit? *About 25 minutes.*

**3. The standards (MLO2.2)** <!-- ref: iso30173 | ISO/IEC 30173:2023 -->
ISO/IEC 30173:2023. *Digital twin — Concepts and terminology.* Clause 3, "Terms and definitions", via the ISO Online Browsing Platform (iso.org/obp).
DIN SPEC 91607:2024. *Digital twins for cities and municipalities.* DIN.
Skim the ISO terms around "digital twin" and "synchronization", then the DIN SPEC's description of an urban digital twin. Note what each one does and doesn't give you. *About 20 minutes.*

## Optional

**4. Instance and aggregate twins, and where the idea came from (MLO2.1) (optional)** <!-- ref: grieves2017 | Grieves & Vickers (2017) -->
Grieves, M., & Vickers, J. (2017). Digital Twin: Mitigating unpredictable, undesirable emergent behavior in complex systems. In F.-J. Kahlen, S. Flumerfelt, & A. Alves (Eds.), *Transdisciplinary Perspectives on Complex Systems* (pp. 85–113). Springer. https://doi.org/10.1007/978-3-319-38756-7_4

**5. Twins for the built environment, the levels Klar et al. build on (MLO2.1, MLO2.3) (optional)** <!-- ref: evans2019 | Evans et al. (2019), IET & Atkins -->
Evans, S., Savian, C., Burns, A., & Cooper, C. (2019). *Digital twins for the built environment.* The Institution of Engineering and Technology (IET) and Atkins.

**6. Connected twins across organisations (federation) (optional)** <!-- ref: gemini2018 | Bolton et al. (2018), The Gemini Principles -->
Bolton, A., et al. (2018). *The Gemini Principles.* Centre for Digital Built Britain, University of Cambridge. https://doi.org/10.17863/CAM.32260 Read the principles on federation and on curation (a twin needs someone responsible for it), which fits video 2.6.

**7. Construction-phase twins: comparing the site with the BIM (MLO2.3) (optional)** <!-- ref: bosche2010 | Bosché (2010) -->
Bosché, F. (2010). Automated recognition of 3D CAD model objects in laser scans and calculation of as-built dimensions for dimensional compliance control in construction. *Advanced Engineering Informatics, 24*(1), 107–118. https://doi.org/10.1016/j.aei.2009.08.006
An early, readable paper on scan-vs-BIM: matching laser scans of a site with the design model to check what was built. For a broader view of twins in construction, see Opoku et al. (2021) from the Module 1 readings.

## Discussion forum

Find something called a digital twin, in your work or in the news. Put it through the five checks: virtual representation, two-way flow, kept in sync, whole lifecycle, clear purpose. What is it really? Then reply to one other post: would you add a sixth check?

## Key terms

*New this module, in the order they come up. All terms: [course glossary](../../../GLOSSARY.md).*

- **Synchronous / asynchronous:** Data exchanged more or less continuously, or at intervals. Neither is better; the rate should suit the use.
- **Temporal resolution:** How finely data is kept over time (every second, every 15 minutes, daily). Choose the coarsest that still answers your question.
- **Maturity level:** How far a twin is embedded in operations, from replication through connection, synchronisation, interaction and automation to interoperability. "Twin" starts at level 4.
- **Five checks:** This course's synthesis of the standards: virtual representation, two-way flow, kept in sync, whole lifecycle, clear purpose.
- **Component, asset, system and urban twin:** Twins classified by scale, from one fan to a building, a campus and a city.
- **Instance / aggregate twin:** A twin of one specific asset, and a view across many instance twins that lets you compare them.
- **Federated twin:** Separately owned twins that keep their owners but agree on what to share, so a loop can close across them.
- **Interconnected / integrated:** Twins linked through translators between their own models, or through one shared vocabulary such as a common data model or ontology.
- **Lifecycle phases:** The life of a twin: creation, operation, evolution (kept in step with the building) and retirement.
- **Design twin:** The twin during design. The design model plus simulation, checked against data measured in the existing building or a similar one.
- **Scan-vs-BIM:** Comparing regular scans of a building site with the design BIM, so that what was built is checked against what was planned while it can still be fixed.
- **Construction twin:** The twin during construction. It compares planned with actual on site, for example through scan-vs-BIM, and hands an as-built model to operations.
- **Handover rule:** At every handover, name who owns the twin, who updates it and who may act on it.
