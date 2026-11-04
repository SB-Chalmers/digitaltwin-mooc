# Module 7: Readings

About an hour of reading in total, lighter than other weeks because Capstone 2 is due. The required readings support the two module learning outcomes. The optional ones are places to keep going after the course.

> **Before publishing:** check every link and reference below, and that each document is still the current version. EU rules in particular get amended and their dates shift.

> **Numbering:** slides cite readings as "Reading 7.N" (the number below). Keep the numbers and the `ref` keys stable; the deck builds check every slide footnote against them.

## Required

**1. The EPBD in short (MLO7.1)** <!-- ref: epbd | Directive (EU) 2024/1275 (EPBD) -->
European Commission. *Energy Performance of Buildings Directive* (overview page), and Directive (EU) 2024/1275 on the energy performance of buildings (recast). EUR-Lex.
Read the Commission's overview page and look for three things: zero-emission buildings, the renovation passport and the digital building logbook. For each one, note what data it would ask your capstone building for. *About 20 minutes.*

**2. Your right to device data (MLO7.1)** <!-- ref: dataact | Regulation (EU) 2023/2854 (Data Act) -->
European Commission. *Data Act explained* (overview and FAQ on Regulation (EU) 2023/2854).
Read the parts on access to data from connected products and on switching between cloud services. Ask yourself: what would this change about vendor lock-in for a building twin? *About 15 minutes.*

**3. AI risk levels (MLO7.2)** <!-- ref: aiact | Regulation (EU) 2024/1689 (AI Act) -->
European Commission. *AI Act* (overview page on the regulatory framework for AI, Regulation (EU) 2024/1689).
Read the four risk levels and what "high-risk" requires: human oversight, logging, documentation. Then decide at which level of the four in video 7.3 a ventilation AI in a lab building would sit. *About 15 minutes.*

**4. Local models, hands on (MLO7.2, optional practice)** <!-- ref: ollama | Ollama / llama.cpp documentation -->
The Ollama documentation (ollama.com) or the llama.cpp README on GitHub.
Skim the quick start. If you have a recent laptop, try running a small open-weight model and ask it a question about your capstone building. Notice what it gets right, and what it makes up. *About 10 minutes to read, longer if you try it.*

## Optional

**5. The digital building logbook (optional)** <!-- ref: logbook2020 | European Commission (2020), digital building logbook -->
European Commission (2020). *Definition of the digital building logbook.* Final report of the study on the development of a European Union framework for buildings' digital logbook.

**6. Open data you can use (optional)** <!-- ref: hvd2023 | Regulation (EU) 2023/138, high-value datasets -->
Commission Implementing Regulation (EU) 2023/138 on high-value datasets (geospatial, earth observation and environment, meteorological, statistics, companies, mobility), and the INSPIRE knowledge base (knowledge-base.inspire.ec.europa.eu).

**7. Data spaces (optional)** <!-- ref: dssc | Data Spaces Support Centre -->
Data Spaces Support Centre (dssc.eu). Start with the "what is a data space" introduction.

**8. Revisit (optional)** <!-- ref: gemini2018 | Bolton et al. (2018), The Gemini Principles -->
The Gemini Principles from Module 1. Reread the nine principles with this module in mind: which of them are about future-proofing?

## Discussion forum

1. Pick one task from your Capstone 2 case where an LLM would really help, and one decision where it shouldn't be allowed to act alone. Say why, using the four levels from video 7.3. Reply to one other post.
2. Go back to the post you wrote in week one about what you wanted from this course, and reply to it. Did you get it?

## Future-proofing checklist (use it on Capstone 2)

- [ ] **Data flows:** you know whether you're building a model, a shadow or a twin, and what it takes to go further (M1)
- [ ] **Standards:** you name things precisely and use open standards (M2, M4)
- [ ] **Data quality:** sensors are calibrated, data is validated before anything is built on it (M3)
- [ ] **Scale:** the scale fits the question (M4)
- [ ] **Ontology:** what the twin knows is described in an ontology, not hard-coded in one app (M5)
- [ ] **People:** there's a roadmap and named owners (M6)
- [ ] **AI:** the AI model can be swapped, its level of autonomy is chosen on purpose, and a person is accountable (M7)
- [ ] **Policy:** you store what the EPBD, the logbook and the passport will ask for (M7)

## Key terms

*New this module, in the order they come up. All terms: [course glossary](../../../GLOSSARY.md).*

- **LLM (large language model):** An AI model trained on large amounts of text that can read and write language and code, and increasingly use tools.
- **AI agent:** An AI system that carries out multi-step tasks by using tools, not just answering.
- **Decision layer:** AI on top of a twin that turns its data into recommendations or actions.
- **Levels of autonomy:** How far an AI decides: it informs, recommends, acts with approval, or acts alone. The level follows the risk.
- **EU AI Act:** The EU regulation that sets risk-based rules for AI; high-risk uses need human oversight, logging and documentation.
- **Open-weight model:** A model whose trained weights are published, so anyone can run it on their own hardware, locally or self-hosted.
- **Token:** The unit of text a model reads and writes; cloud models are billed per token.
- **Vendor lock-in:** Being unable to change supplier without rebuilding, because hardware, software or data only work with that supplier.
- **EPBD:** The EU Energy Performance of Buildings Directive, recast in 2024.
- **Renovation passport / digital building logbook:** A step-by-step renovation plan for a specific building, and one place for the relevant data about a building throughout its life.
- **Data Act:** The EU regulation that gives users the right to the data their connected devices produce, and makes it easier to switch cloud providers.
