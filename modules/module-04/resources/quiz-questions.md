# Module 4: Quizzes

Two quizzes, both written against the Module 4 learning outcomes and the v1.0 script. The graded quiz uses AEC scenarios rather than recall (see the assessment table in `SYLLABUS.md`).

| | Practice quiz | Graded quiz 4 |
|---|---|---|
| Questions | 5 multiple choice | 5 multiple choice, drawn from a pool of 10 |
| Counts towards the grade | No | Yes (part of the 40% for module quizzes) |
| Attempts | Unlimited | Up to 3 |
| Feedback | Explanation after each answer | Score after each attempt; explanations after the last attempt |

**How the graded pool works.** Each graded slot (G1 to G5) has two versions, a and b, that test the same outcome at the same level with a different scenario. Each attempt draws one version per slot, so a learner sees five questions and the attempts differ. Don't shuffle the answer options: the explanations refer to them by letter, and the correct letters are already balanced across the pool. When a question asks for the negative or the opposite (not, least, on site rather than in the cloud), that word is in bold so it can't be missed.

**Learning outcomes**
- MLO4.1: Explain geospatial data fundamentals and common formats (supports LO5, LO6)
- MLO4.2: Analyze how digital twin requirements vary across scales (supports LO6)
- MLO4.3: Apply international standards for spatial digital twins (supports LO3)

---

## Practice quiz (ungraded)

### P1. In the sea (MLO4.1 · Understand)

**Sam loads the chemistry building's BIM model onto the city's map, and it lands out in the sea. What is the most likely cause?**

A) The BIM uses local coordinates and hasn't been georeferenced
B) The BIM model is at the wrong level of detail for the city's map
C) The city's map is a raster
D) The file is too large for the map

**Answer: A.** A BIM model is usually drawn around its own origin. Until it's pinned to the earth (a known point, the direction to north and the height system), its coordinates mean nothing on the city's map.

### P2. Vector or raster? (MLO4.1 · Understand)

**Which of these is raster data?**

A) The heat network, stored as lines with pipe diameters
B) Building footprints with floor area and year built
C) Meter locations stored as points, each with its meter ID and type
D) A heat density map giving the heat used per hectare, cell by cell

**Answer: D.** A raster is a grid of cells, each with a value. Lines, polygons and points with attributes are vector data.

### P3. What changes with scale (MLO4.2 · Understand)

**As you zoom out from one fan to a whole city, which of these typically happens?**

A) The resolution increases and the updates get faster as you zoom out
B) Resolution drops, objects multiply, more data belongs to others
C) The number of objects drops
D) Nothing changes if you use the same platform

**Answer: B.** The extent grows, the resolution drops, the number of objects explodes, updates slow down and the owners change. The platform doesn't change any of that.

### P4. A picture or the data? (MLO4.3 · Apply)

**Sam needs every building on campus from the city's server, with floor area and year built, so the twin can calculate with them. Which service fits?**

A) WMS
B) 3D Tiles
C) OGC API – Features (or WFS)
D) A screenshot of the city's 3D viewer

**Answer: C.** WMS returns a picture of the map, which you can't query. OGC API – Features (and the older WFS) returns the features themselves, with their attributes. 3D Tiles is for streaming a 3D city to look at.

### P5. Levels of detail (MLO4.3 · Remember)

**In CityGML, what's the difference between LoD1 and LoD2 for a building?**

A) LoD1 is the footprint only; LoD2 is a block at the building's height
B) LoD1 is outdoors; LoD2 is indoors
C) LoD2 is always required for a digital twin
D) LoD1 is a block; LoD2 adds the real roof shape

**Answer: D.** LoD0 is the footprint, LoD1 a block, LoD2 adds the roof shape and LoD3 the outer details. Which one you need depends on the question (C is wrong).

---

## Graded quiz 4 (pool of 10, five drawn per attempt)

### G1a. Mixing coordinate systems (MLO4.1 · Apply)

**A contractor sends GPS positions of new manholes in latitude and longitude (WGS 84). The municipality's map uses a national grid in metres. Sam plots the points directly and they all land in one tiny cluster far from the site. What should Sam do?**

A) Ask the contractor to measure again
B) Shift the points by hand until they line up with the streets
C) Transform the points from WGS 84 to the national grid
D) Round the coordinates to fewer decimals

**Answer: C.** Both sets of coordinates are correct; they're just in different reference systems. Degrees plotted as if they were metres end up in the wrong place. Transform them into the same CRS first; moving points by hand (B) hides the error instead of fixing it.

### G1b. Which coordinates? (MLO4.1 · Apply)

**Robin's team receives a file of campus building points with plain numbers for x and y and nothing to say what they mean. What should they ask the campus for first?**

A) A higher level of detail for every building
B) The coordinate reference system they're in (e.g. its EPSG code)
C) A raster version of the same data, so it can be laid over the city's map
D) The BIM models of every building

**Answer: B.** Coordinates mean nothing without their reference system. With the CRS, Robin's team can transform the points onto the city's grid; without it, they're guessing.

### G2a. The heat plan (MLO4.2 · Analyse)

**Robin, the city's energy planner, is sizing a district heating network for 2035 and asks the university for building data. Which data set best fits the question?**

A) Every BMS reading from every room, every minute
B) The full BIM model of every building, so the city has every detail
C) A single annual total for the whole campus
D) Hourly heat demand per building, with the coldest-day peak

**Answer: D.** The question is city scale and the network is sized by the hourly peak. Room-level, minute-by-minute data (A) and full BIM models (B) are far more detail than the question needs, and include data that should stay on campus. An annual campus total (C) is too coarse to place the demand or find the peak.

### G2b. Why does Lab 3 overheat? (MLO4.2 · Analyse)

**Alex wants to find out why Lab 3 overheats on afternoons when it's booked. Which data fits that question?**

A) Hourly heat demand per building on the city's map
B) Lab 3's temperature, airflow and bookings, every few minutes
C) The city's LoD2 model of the campus
D) Annual energy use for all twenty buildings, compared on the city's map

**Answer: B.** The question is about one room at the scale of minutes, so it needs room-level data at a fine resolution. The city-scale data that suits Robin's question (A, C, D) is far too coarse here. Same campus, different question, different scale.

### G3a. Choosing the LoD for solar (MLO4.2, MLO4.3 · Apply)

**A city wants to estimate the solar panel potential of every roof in a district. Which level of detail is the minimum it needs?**

*Keep the options in this order.*

A) LoD0, the footprints
B) LoD1, blocks
C) LoD2, with the real roof shapes
D) LoD3 plus indoor spaces

**Answer: C.** Solar potential depends on the slope and orientation of each roof surface, which first appears at LoD2. LoD3 and indoor detail add cost without helping this question.

### G3b. Choosing the LoD for heat (MLO4.2, MLO4.3 · Apply)

**For a first estimate of heat demand across the district, Robin needs each building's footprint, height and heated volume. Which level of detail is the minimum?**

*Keep the options in this order.*

A) LoD0, the footprints
B) LoD1, blocks
C) LoD2, with the real roof shapes
D) LoD3 plus indoor spaces

**Answer: B.** A block (the footprint pushed up to the building's height) gives the volume, which is enough for a first estimate. Footprints alone (A) have no height, and roof shapes (C) add little to this question.

### G4a. Dropping BIM into the city (MLO4.1, MLO4.3 · Apply)

**A 2019 IFC model of a lab building is added to the city's CityGML model. It ends up a metre above the street and turned a few degrees. What went wrong, and where should it be fixed?**

A) Missing georeferencing; set it in the IFC (e.g. IfcMapConversion)
B) The CityGML model is at the wrong LoD; raise it to LoD3
C) The IFC model is too detailed; delete the interior and export it again
D) The city's server uses WMS instead of OGC API – Features

**Answer: A.** Height and rotation errors are georeferencing errors. IFC4 can store where the model sits on earth (IfcMapConversion), but only if someone fills it in. Simplifying the model (C) may help with size, but it doesn't fix the position.

### G4b. A wing that isn't built yet (MLO4.1, MLO4.3 · Apply)

**It's 2034. The design team sends Sam the design IFC for the chemistry building's new wing, which won't be built until 2035. Robin wants it on the city's map now, to size the campus substation. What should Sam do?**

A) Wait until the wing is built and metered, then add it to the map
B) Send the full design IFC, since a design model holds nothing that's private
C) Add it as a finished building, using the old labs' measured demand
D) Pin and simplify it, mark it as planned, with its forecast demand

**Answer: D.** A designed building goes on the map the same way as an existing one: pinned to the earth, simplified for the audience, and marked as planned, with a forecast where a meter reading would be. The design team's forecast is sized from the twin's measured loads. Waiting (A) means Robin sizes the substation twice, and treating the wing as the old labs (C) gets both its status and its demand wrong.

### G5a. One platform for the city (MLO4.3 · Understand)

**The campus, the energy company and the city each email each other spreadsheets once a year. Which standard describes how they could instead plug into one city data platform through open interfaces?**

A) ISO/IEC 30173
B) ISO 19107
C) DIN SPEC 91357 (Open Urban Platform)
D) OGC 3D Tiles

**Answer: C.** DIN SPEC 91357 is a reference architecture for an open urban platform that many organisations can connect to. ISO/IEC 30173 defines digital twin terms (Module 2), ISO 19107 describes geometry, and 3D Tiles streams 3D content.

### G5b. Streaming the city (MLO4.3 · Understand)

**Robin's office wants to publish the city's 3D buildings so that anyone can explore them smoothly in a web browser. Which standard is built for that?**

A) OGC 3D Tiles
B) WMS
C) ISO/IEC 30173
D) DIN SPEC 91357 (Open Urban Platform)

**Answer: A.** 3D Tiles streams large 3D content to viewers bit by bit. WMS serves flat map pictures, ISO/IEC 30173 defines digital twin terms, and DIN SPEC 91357 describes an urban data platform, not a streaming format.

---

*Quiz bank version 4 · 1 November 2026 (G4b now a design-stage IFC) · graded pool of ten; answer letters balanced (see the quiz review)*
