# Module 3: Readings

About an hour of reading in total. The required readings support the four module learning outcomes. The optional ones are for anyone who wants to go deeper.

> **Before publishing:** check every link and DOI below, and that the Microsoft and buildingSMART pages still exist under these names.

> **Numbering:** slides cite readings as "Reading 3.N" (the number below). Keep the numbers and the `ref` keys stable; the deck builds check every slide footnote against them.

## Required

**1. From BIM to twins: the technology layers (MLO3.1)** <!-- ref: deng2021 | Deng et al. (2021) -->
Deng, M., Menassa, C. C., & Kamat, V. R. (2021). From BIM to digital twins: A systematic review of the evolution of intelligent building representations in the AEC-FM industry. *Journal of Information Technology in Construction (ITcon), 26*, 58–83. https://doi.org/10.36680/j.itcon.2021.005
Open access. Read the framework sections, and see how each step adds a layer to the stack from the video. *About 25 minutes.*

**2. Connecting sensors to building models (MLO3.2)** <!-- ref: tang2019 | Tang et al. (2019) -->
Tang, S., Shelden, D. R., Eastman, C. M., Pishdad-Bozorgi, P., & Gao, X. (2019). A review of building information modeling (BIM) and the internet of things (IoT) devices integration: Present status and future trends. *Automation in Construction, 101*, 127–139. https://doi.org/10.1016/j.autcon.2019.01.020
Read the sections on integration methods. Notice how many of the problems are about formats and meaning, not about the sensors. *About 20 minutes.*

**3. AI on a real campus twin (MLO3.4)** <!-- ref: lu2020anomaly | Lu et al. (2020) -->
Lu, Q., Xie, X., Parlikad, A. K., & Schooling, J. M. (2020). Digital twin-enabled anomaly detection for built asset monitoring in operation and maintenance. *Automation in Construction, 118*, 103277. https://doi.org/10.1016/j.autcon.2020.103277
Anomaly detection on pumps in a university building, much like AHU-2's fan. Read the introduction and the case study, and look at what data the method needs. *About 15 minutes.*

**4. One platform, from the inside (MLO3.3)** <!-- ref: azuredt | Microsoft, What is Azure Digital Twins? -->
Microsoft. *What is Azure Digital Twins?* Microsoft Learn. https://learn.microsoft.com/azure/digital-twins/overview
A short overview of a twin graph platform. While you read it, ask Sam's question: which layers of the stack does it cover, and which does it leave to you? *About 10 minutes.*

## Optional

**5. A whole-campus case (optional)** <!-- ref: lu2020campus | Lu et al. (2020), West Cambridge -->
Lu, Q., Parlikad, A. K., Woodall, P., Don Ranasinghe, G., Xie, X., Liang, Z., Konstantinou, E., Heaton, J., & Schooling, J. (2020). Developing a digital twin at building and city levels: Case study of West Cambridge campus. *Journal of Management in Engineering, 36*(3), 05020004. https://doi.org/10.1061/(ASCE)ME.1943-5479.0000763

**6. Edge computing (optional)** <!-- ref: shi2016 | Shi et al. (2016) -->
Shi, W., Cao, J., Zhang, Q., Li, Y., & Xu, L. (2016). Edge computing: Vision and challenges. *IEEE Internet of Things Journal, 3*(5), 637–646. https://doi.org/10.1109/JIOT.2016.2579198

**7. Open standards for buildings (optional)** <!-- ref: ifc | buildingSMART, IFC -->
buildingSMART International. *Industry Foundation Classes (IFC).* https://www.buildingsmart.org/standards/bsi-standards/industry-foundation-classes/

## Discussion forum

Pick a building, a bridge, a building site or another asset you know. Sketch its stack: what you'd sense, how it gets connected, where the data lives, what you'd analyse and who would see it. Which layer would be hardest, and why? Reply to one other post with one thing you'd add or change.

## Key terms

*New this module, in the order they come up. All terms: [course glossary](../../../GLOSSARY.md).*

- **Stack:** The five layers of a working twin: sense, connect, store, model and analyse, see and act.
- **BMS:** Building management system. The building's own control and monitoring system.
- **Live, static and event data:** What the building is doing now (readings), what it is (BIM, drawings) and what has happened to it (maintenance, incidents).
- **Edge gateway:** A small computer on site that reads local systems such as the BMS, checks the data and sends it on.
- **BACnet, MQTT and JSON:** A building automation protocol (BACnet), and a lightweight messaging protocol and text format (MQTT, JSON) used to send sensor data to the cloud.
- **Calibration and drift:** Checking a sensor against a known reference; drift is the slow loss of accuracy over time.
- **Anomaly detection:** A model that learns normal behaviour and flags departures from it.
- **Surrogate model:** A fast, trained stand-in for a slow simulation.
- **Garbage in, garbage out:** A model trained on wrong data learns the wrong normal, and its output still looks confident.
- **Twin graph:** A model of things and the relationships between them, with live data attached.
- **GIS:** Geographic information systems. Software that stores and analyses where things are.
- **Edge computing:** Processing on or near site, for anything urgent or that must work without the network.
- **Cloud computing:** Storage and computing on demand over the internet, for anything big, slow or shared.
- **API:** Application programming interface. A documented way for one program to read from or write to another.
- **Format vs meaning:** Converting data into the same format (syntax) doesn't make systems agree on what it refers to (semantics).

---

*Version 2 · 31 October 2026 · replaces the February 2026 list*
