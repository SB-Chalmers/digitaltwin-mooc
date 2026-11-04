# Module 4: Readings

About an hour of reading in total. The required readings support the three module learning outcomes. The optional ones are for anyone who wants to go deeper, or who is working on the spatial side of Capstone 2.

> **Before publishing:** check every link and DOI below.

> **Numbering:** slides cite readings as "Reading 4.N" (the number below). Keep the numbers and the `ref` keys stable; the deck builds check every slide footnote against them.

## Required

**1. Coordinates, vector and raster (MLO4.1)** <!-- ref: qgis | QGIS, A Gentle Introduction to GIS -->
QGIS Project. *A Gentle Introduction to GIS*, chapters "Vector Data", "Raster Data" and "Coordinate Reference Systems". docs.qgis.org.
Free, short and well illustrated. Read the three chapters and look for the difference between a geographic CRS (like WGS 84) and a projected one (like SWEREF 99 TM). *About 25 minutes.*

**2. Twins at city scale (MLO4.2)** <!-- ref: ketzler2020 | Ketzler et al. (2020) -->
Ketzler, B., Naserentin, V., Latino, F., Zangelidis, C., Thuvander, L., & Logg, A. (2020). Digital Twins for Cities: A State of the Art Review. *Built Environment, 46*(4), 547–573. https://doi.org/10.2148/benv.46.4.547
A review from the Digital Twin Cities Centre at Chalmers. Read the introduction and the sections on data and scale. Look for what changes when a twin covers a city rather than a building. *About 25 minutes.*

**3. CityGML 3.0 and levels of detail (MLO4.3)** <!-- ref: kutzner2020 | Kutzner et al. (2020) -->
Kutzner, T., Chaturvedi, K., & Kolbe, T. H. (2020). CityGML 3.0: New Functions Open Up New Applications. *PFG – Journal of Photogrammetry, Remote Sensing and Geoinformation Science, 88*, 43–61. https://doi.org/10.1007/s41064-020-00095-z
Open access. Read the overview and the section on the revised LoD concept (LoD0–3, with indoor spaces at any LoD). *About 15 minutes.*

## Optional

**4. BIM meets GIS (MLO4.1, MLO4.3) (optional)** <!-- ref: liu2017 | Liu et al. (2017) -->
Liu, X., Wang, X., Wright, G., Cheng, J. C. P., Li, X., & Liu, R. (2017). A state-of-the-art review on the integration of Building Information Modeling (BIM) and Geographic Information System (GIS). *ISPRS International Journal of Geo-Information, 6*(2), 53. https://doi.org/10.3390/ijgi6020053

**5. Levels of detail, in more detail (optional)** <!-- ref: biljecki2016 | Biljecki et al. (2016) -->
Biljecki, F., Ledoux, H., & Stoter, J. (2016). An improved LOD specification for 3D building models. *Computers, Environment and Urban Systems, 59*, 25–37. https://doi.org/10.1016/j.compenvurbsys.2016.04.005

**6. CityJSON (optional)** <!-- ref: ledoux2019 | Ledoux et al. (2019) -->
Ledoux, H., Arroyo Ohori, K., Kumar, K., Dukai, B., Labetski, A., & Vitalis, S. (2019). CityJSON: A compact and easy-to-use encoding of the CityGML data model. *Open Geospatial Data, Software and Standards, 4*, 4. https://doi.org/10.1186/s40965-019-0064-0

**7. The standards themselves (optional)** <!-- ref: standards | OGC, DIN and ISO standards -->
- OGC API – Features, Part 1: Core (2019). ogcapi.ogc.org/features
- OGC 3D Tiles (community standard). ogc.org/standards/3dtiles
- DIN SPEC 91357:2017, *Reference Architecture Model Open Urban Platform (OUP)*. Beuth Verlag.
- ISO 19111:2019, *Geographic information — Referencing by coordinates*; ISO 19107:2019, *Geographic information — Spatial schema*.

**Data spaces and open data** (taught in Modules 6 and 7)
- INSPIRE Directive 2007/2/EC: inspire.ec.europa.eu
- Common European data spaces and GAIA-X: see the Module 6 readings.

## Discussion forum

1. **Pick the scale.** Take one question from your own work (or your capstone case) and run it through the five scale questions from video 4.3: what's the question, who asks it, how far does it reach, how often does the answer change, and whose data is it? Which scale does it point to, and which LoD would you need?
2. **Whose map?** Are you more like Alex, Sam or Robin? Name one piece of spatial data you'd need from someone else, and who owns it. Reply to one post from someone in a different role.

## Key terms

*New this module, in the order they come up. All terms: [course glossary](../../../GLOSSARY.md).*

- **Coordinate reference system (CRS):** What your coordinates mean: where zero is, which way the axes point, and the units. For example WGS 84, SWEREF 99 TM, or a BIM model's local system.
- **Georeferencing:** Pinning a model to the earth with a known point, the direction to north and the height system.
- **Vector / raster data:** Things as points, lines and polygons with attributes (vector), or a grid of cells each holding a value (raster).
- **Scale:** How much of the world a twin covers. As it grows, the resolution drops, the objects multiply, updates slow down and the owners change.
- **WMS / OGC API – Features / 3D Tiles:** Web standards that return a map picture, the features themselves as data, and a streamed 3D city.
- **CityGML / CityJSON:** The OGC standard for 3D city models with meaning attached; CityJSON is a lighter encoding of the same model.
- **Level of Detail (LoD):** LoD0 footprint, LoD1 block, LoD2 roof shape, LoD3 outer details; CityGML 3.0 can add indoor spaces at any LoD.
- **Open Urban Platform:** DIN SPEC 91357, a reference architecture for a city data platform that many organisations can plug into through open interfaces.
- **IFC:** Industry Foundation Classes, the open buildingSMART standard for building information (ISO 16739).
- **IfcMapConversion:** The part of IFC4 that stores where a BIM model sits on earth.

---

*Version 1 · 31 October 2026*
