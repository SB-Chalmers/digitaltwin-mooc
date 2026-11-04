# Module 4: Spatial Data & Multi-Scale Digital Twins - Video Script

**Target duration:** ~26 minutes (6 short videos)
**Module:** 4 of 7
**Presenter:** Sanjay Somanath (everything recorded on camera)
**Recurring case:** the 20-building campus and its chemistry building. **Alex** (facility manager, uses and owns the twin), **Sam** (the university's digital twin developer, builds it) and **Robin** (energy planner at the city, plans with it). All three are they/them.
**Module learning outcomes:** MLO4.1 geospatial data fundamentals and common formats · MLO4.2 how twin requirements change across scales · MLO4.3 international standards for spatial twins

> **Cues**
> `[SLIDE: title]` is when a slide comes up. The text under it is what I say.
> `[CAM: full]` me full screen, no slide. `[CAM: corner]` slide with me in the bottom-right corner. `[CAM: off]` slide only, voice over (diagrams and animations that need the whole screen).
> This is a guide to talk from, not a text to read word for word. Say it your own way.

---

## Video 4.1: Robin's Email [~2 min]

[SLIDE: Module 4 intro] `[CAM: off]`

`[CAM: full]`

Welcome to Module 4. So far we've mostly stayed inside one building. This week we zoom out, to the whole campus and the city around it. And we start with an email.

[SLIDE: Robin's email] `[CAM: off]`

This is Robin. Robin is an energy planner at the city, and right now they're writing the district heating plan for 2035. The energy company wants to run the network at lower temperatures and extend it to new areas. And the campus is one of its biggest customers.

So Robin emails the university: "Can you send us each building's heat demand, on our map, by March?"

Three people read that email, and they read it three different ways.

Robin needs one number per building per hour, for the whole district, on the city's map. Alex owns the meters and knows every building on campus, but thinks in rooms and fans. And Sam, who you met in Module 3, is the one who has to make the data fit.

Here's the problem. Our twin can tell you the fan speed in Lab 3 to the second. But it can't put the chemistry building on Robin's map. It knows *what*. It doesn't know *where*.

[SLIDE: Three people, one twin] `[CAM: corner]`

I want to point something out. Up to now it might have looked like a twin is a facility manager's tool. It isn't only that. Someone builds it, someone runs a building with it, and someone outside, often the city, wants something from it. Whatever you do, you'll probably recognise yourself in one of these three. And later this week you'll see a fourth group use it too: the people designing the building's next chapter.

[SLIDE: This module] `[CAM: corner]`

So this module answers Robin's email, step by step. Where things are. How much detail you need. And the standards that let a campus and a city share data at all.

`[CAM: full]`

Let's start with the most basic question. Where actually is the chemistry building?

---

## Video 4.2: Where Is It? [~5 min]

[SLIDE: Sam's first afternoon] `[CAM: off]`

Sam opens the platform. It's the same one they started in Module 3, but now with a map in the middle.

First, the city's base map. Streets, blocks, the river. Fine.

Then the campus buildings, straight out of the BIM models. And they land in the wrong place. One of them is out in the sea.

What happened? Three different ideas of "where".

The BIM model of the chemistry building was drawn around its own origin. Zero, zero, zero is a corner of the building, and everything is measured from there in millimetres. It knows the building perfectly, and it has no idea where on earth it is.

The city's map uses Sweden's national grid. And Alex's phone uses GPS, which is latitude and longitude.

[SLIDE: Coordinate systems] `[CAM: corner]`

Each of those is a coordinate reference system, a CRS. It says what your numbers mean: where zero is, which way the axes point, and what the units are.

GPS uses WGS 84. Positions are angles, latitude and longitude, on a model of the whole earth. Great for finding things, not great for measuring them, because a degree isn't a fixed number of metres.

National grids, like SWEREF 99 TM in Sweden, flatten a piece of the earth onto a plane. Now your numbers are metres, east and north, and you can measure areas and distances properly. Most countries have one, and many cities use a local version.

And then there's the BIM model's local system. Perfect inside the building, meaningless outside it.

None of these is wrong. They're just different. The mistakes happen when you mix them without knowing.

[SLIDE: Georeferencing] `[CAM: corner]`

The fix is georeferencing. You pin the model to the earth. You need one point where you know both the model's coordinates and the real-world ones, usually a surveyed corner. You need the direction to north. And you need the height system, so the ground floor ends up at the right height.

Sam does that for each building, and they all snap into place. Robin will never see this step. They'd only notice if it was wrong.

[SLIDE: Vector and raster] `[CAM: off]`

Now there's something else on Sam's screen. The data comes in two basic shapes.

Vector data is things. A building is a polygon. A heat pipe is a line. A meter is a point. Each one has attributes attached: the building's floor area, the pipe's diameter, the meter's ID.

Raster data is a grid of cells, like pixels, where each cell holds a value. The city's heat density map is a raster: how much heat is used per hectare, cell by cell. So is an elevation model, or a satellite image.

You'll find both in a twin. Planners like Robin often think in grids, because they cover the whole city evenly. Buildings, pipes and meters are things, so they're vectors. Sam needs both, and needs them to line up.

[SLIDE: Formats you'll meet] `[CAM: off]`

You'll run into a lot of file formats. Here's a cheat sheet, sorted by what they hold rather than by name.

For vector data: GeoJSON, GeoPackage, and the old but everywhere Shapefile. For rasters: GeoTIFF. For point clouds from laser scanning: LAS and its compressed version, LAZ. For 3D cities: CityGML and CityJSON, which we'll come back to in a bit. And for buildings: IFC, which you know from BIM.

You don't need to memorise these. Just know which kind of data you're looking at, because that decides what you can do with it.

[SLIDE: Where the data comes from] `[CAM: corner]`

And where does Sam get the city's layers from? A lot of it is open. National mapping agencies, like Lantmäteriet in Sweden, publish maps, elevation and building footprints, and much of it as open data. In the EU, the INSPIRE directive makes public bodies share spatial data in common ways. We'll get to the policy side in Module 7.

`[CAM: full]`

So now the map and the buildings line up. But how much detail does Robin actually need?

---

## Video 4.3: How Much Detail? [~5 min]

[SLIDE: Zoom out] `[CAM: off]`

In Module 2 we zoomed out from AHU-2's fan to the building, the campus and the city, and the rule was: start from the question, then pick the scale. Now let's look at what happens to the *data* as you zoom out.

Start at the fan. The extent is one machine. You measure vibration a thousand times a second, in millimetres. One object. And it's Alex's.

Zoom out to the chemistry building. Hundreds of objects: rooms, ducts, sensors. Readings every minute.

The campus. Twenty buildings, thousands of objects. You start summing things up, every fifteen minutes.

The city. Thousands of buildings. One number per building per hour is plenty. And now most of the data isn't yours. The network belongs to the energy company, the map to the city, the terrain to Lantmäteriet.

[SLIDE: What changes as you zoom out] `[CAM: corner]`

So five things change together.

The extent grows. The resolution drops, from millimetres and seconds to metres and hours. The number of objects explodes. The update rate slows down. And the owner changes, from you to lots of other people.

None of that is bad. It's just what scale means. The mistake is to carry one scale's data into another one's question.

[SLIDE: One meter, two views] `[CAM: off]`

Here's that in Robin's request.

Alex looks at the chemistry building's heat every minute, down to AHU-2, because that's how you find a fault. Robin wants the same heat, but as one number per building per hour, and especially the peak on the coldest days in January, because that's what sizes the network.

So Sam doesn't send Robin the BMS. They sum the meters per building, per hour, and send that. Robin never sees a fan, and they shouldn't. Room-level detail stays on campus. How you share data like this on agreed terms is something we'll come back to in Module 6.

Same twin, same meters. Two views at two scales.

[SLIDE: Picking the scale] `[CAM: off]`

When you're scoping a twin, here are the questions I'd ask, in this order. It's also this week's activity.

What's the question? Who's asking it? How far does it reach: one machine, one building, the campus, the city? How often does the answer change? And whose data is it?

Run Robin's question through that. Heat demand for a district plan. Asked by the city. Reaches the whole district. Changes over years, but sized by the hourly peak. And the data belongs to lots of owners. That points straight at a city-scale view with simple buildings, hourly data and clear agreements.

`[CAM: full]`

Which brings up the next problem. The city's 3D model and the campus data were made by different people, in different tools. How do they fit together?

---

## Video 4.4: Speaking the Same Language [~6 min]

[SLIDE: Speaking the same language] `[CAM: corner]`

This is where standards come in. And I want to keep this practical: for each one, what problem does it solve for Sam and Robin?

Underneath everything is the ISO 19100 series for geographic information. ISO 19111 is about coordinate reference systems, everything we did in the last video. ISO 19107 is about how you describe geometry: points, lines, surfaces, solids. You'll rarely read them, but most of the tools you use are built on them.

[SLIDE: A picture or the data?] `[CAM: off]`

Then there are the Open Geospatial Consortium standards, OGC, for getting spatial data from one system to another over the web.

Say Sam asks the city's server for its buildings. With a Web Map Service, WMS, they get back a picture. A nice map image. Fine to look at, but you can't ask it anything. It's pixels.

With a Web Feature Service, WFS, or its modern successor, OGC API Features, Sam gets the buildings themselves, as data. Each one with its geometry and attributes. Now Sam can ask: give me every building on campus, with its floor area and year built.

And when Robin's colleagues want to see the whole city in 3D in a browser, there's 3D Tiles. It streams the city in pieces, with more detail where you're looking, a bit like a map app loads tiles as you zoom.

So: WMS for a picture, features for data, 3D Tiles for looking around in 3D.

[SLIDE: CityGML] `[CAM: corner]`

Now, the city's 3D model itself. A lot of cities keep theirs in CityGML, an OGC standard that's now at version 3.0. There's also CityJSON, a lighter way of writing the same thing.

What makes CityGML different from a 3D model in a game is meaning. A building isn't just a pile of triangles. It's a building, with a roof, walls and ground surface, and with attributes like height, use and year built. Roads, terrain, water and vegetation are there too. That's why you can ask a city model questions, not just look at it.

[SLIDE: Level of detail] `[CAM: off]`

And CityGML has an idea that's really useful for scale: level of detail, LoD.

Here's the chemistry building. LoD0 is just its footprint, the outline on the ground. LoD1 is a block: the footprint pushed up to the building's height. LoD2 adds the real roof shape. LoD3 adds windows, doors and things on the outside, like AHU-2 on the roof. And on top of that, CityGML 3.0 can also describe indoor spaces, like Lab 3.

Which one do you need? Robin's heat plan needs LoD1, with the right attributes: floor area, year built, heat demand. That's it. Alex's twin needs the rooms. Higher isn't better. It's whatever answers the question, which is the same rule as before.

[SLIDE: An open urban platform] `[CAM: corner]`

There's one more standard I want to mention, because it's about how a city puts all of this together: DIN SPEC 91357, the reference architecture for an Open Urban Platform.

It describes a city data platform in layers, from the sensors and data sources at the bottom, through data management and services, up to the apps people use, with open interfaces between them. The point is that the campus, the energy company and the city can plug into the same platform, instead of emailing files to each other.

For Robin, that's the difference between getting a spreadsheet in March and getting a live link that's still up to date next year.

[SLIDE: IFC and CityGML] `[CAM: corner]`

And how does this relate to the BIM you already know?

IFC describes how a building is *made*. Every wall, duct and fume cupboard, Lab 3 down to the last socket. CityGML describes how a city *looks and is used*. Buildings, roads, terrain. They overlap at one thing: the building.

And it isn't only buildings anymore. Since IFC 4.3, IFC also covers bridges, roads, rail and ports, so infrastructure meets GIS in exactly the same way. There the overlap is the bridge or the road.

`[CAM: full]`

So can Sam just drop the chemistry building's BIM straight into the city model?

---

## Video 4.5: BIM Meets GIS [~6 min]

[SLIDE: Can we just drop it in?] `[CAM: corner]`

Short answer: not without some work. Let's look at what Sam runs into.

[SLIDE: Where BIM and GIS don't match] `[CAM: corner]`

One, coordinates. The BIM model is local, the city is georeferenced. IFC can actually store where it is on earth. In IFC4 that's IfcMapConversion. But only if someone fills it in, and in a 2019 model, nobody did.

Two, detail. BIM is in millimetres and has every screw. The city works in metres. The chemistry building's BIM alone is bigger than the city's model of the whole district.

Three, inside and outside. BIM is mostly about the inside. GIS is mostly about the outside, and the ground around it.

Four, names. The same room is an IfcSpace in one and a room in CityGML, with different IDs. We'll come back to that one.

And five, purpose. The BIM was made to build the building. The city model was made to plan the city. Neither was made for the other.

[SLIDE: Pinning the building] `[CAM: off]`

So here's what Sam does with the chemistry building.

First, georeference it. One surveyed corner, the direction to north, and the height system. Get the height wrong and the building floats a metre above the street. Get the angle wrong by a few degrees and the heat pipe misses the substation.

Then, simplify it for the audience. The city doesn't need the fume cupboards. Sam publishes the building at LoD2, with the attributes Robin needs. Robin's plan would work with a block, but the rest of the city's model is LoD2, so the campus matches it. The full BIM stays on campus, where Alex uses it.

And then link the two. The simple building in the city model and the detailed one on campus point to each other, so if something changes, you know where.

[SLIDE: Robin's answer] `[CAM: off]`

And that's how Sam answers Robin's email.

Each campus building on the city's map, with its heat demand, hour by hour, and the January peak.

And one building stands out. Remember the chemistry building from Module 2? 410 kilowatt hours per square metre, about three times the campus median. All that lab ventilation means it needs higher heating temperatures than the network wants to deliver in 2035.

But the twin also knows the chemistry labs are due for a refit in 2035. So Robin plans the campus substation upgrade for after the refit, not before. And Alex now has a good argument for which building to renovate first.

That's one twin with three views. Robin got a city plan. Alex got a renovation priority. And Sam got a twin that sits in the city, not next to it.

[SLIDE: The twin feeds the refit] `[CAM: off]`

Now, remember that refit. The twin doesn't just wait for it. It feeds it.

The design team starts on the refit in 2033: an architect, and building services and structural engineers at a consultancy. By then the twin has about seven years of measured loads. The peak heat and the exhaust air, room by room, through seven cold Januaries. So when they size the heating and the exhaust for the new wing, they start from what the labs actually used, not from a rule of thumb with a safety margin on top of a safety margin.

And Robin doesn't have to wait for the wing to be built to see what it will need. The design team's BIM goes on the city's map the same way Sam's did. Pinned, simplified, but with a forecast where the meter reading would be. So Robin sizes the substation once, for the campus that's coming, not twice.

That's the design team and the city using the same twin before anything is built. In Module 2 we called that a design twin.

[SLIDE: Same twin, other questions] `[CAM: corner]`

And once the campus sits on the map, the same twin answers other questions too. Which roofs are good for solar panels. What a new building permit would affect. How to find your way around campus. Or which buildings are at risk when a cloudburst floods the streets.

Every one of those is a *where* question. None of them could be answered by the building twin alone.

---

## Video 4.6: Recap [~2 min]

[SLIDE: Key takeaways] `[CAM: corner]`

Let's wrap up. Three things from this module.

One, a twin needs to know where. Coordinate reference systems tell you what the numbers mean, and georeferencing pins a model to the earth. Mix them up and nothing lines up.

Two, pick the scale from the question, and the data follows. As you zoom out, the extent grows, detail drops, the objects multiply, updates slow down and the owners change.

Three, standards let the pieces fit. CityGML and its levels of detail for the city, IFC for the building, and OGC services to pass data between them.

And remember the three people. One twin is usually built by one person, used by another and asked for things by a third. And it can feed the design of what comes next.

[SLIDE: Next: Module 5] `[CAM: corner]`

But there's still something missing. Now everything lines up on the map. But the BMS calls it "Lab 3". The BIM model calls it "Room C3.012". And the city's model calls it "Building 7". The twin doesn't know those are the same thing.

That's not geometry anymore, it's meaning. And that's what Sam works on in Module 5: ontologies.

[SLIDE: Before you move on] `[CAM: corner]`

Before that: the readings, the practice quiz, and this week's activity. Take a question from your own work and run it through the five scale questions: what's the question, who asks, how far does it reach, how often does it change, and whose data is it. Post it in the forum. Then do the graded quiz, three attempts as usual.

`[CAM: full]`

And if you're a planner like Robin, I'd love to hear what you'd ask a campus for.

[SLIDE: Module 4 outro] `[CAM: off]`

See you in Module 5.

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| 4.1 | Robin's Email | 2 min | Full camera to open and close; the email animation is slide only |
| 4.2 | Where Is It? | 5 min | Animations slide only; corner for the concept slides; full camera for the last line |
| 4.3 | How Much Detail? | 5 min | Animations and the decision tree slide only; corner for the list; full camera for the last line |
| 4.4 | Speaking the Same Language | 6 min | Corner; the web services and LoD animations are slide only |
| 4.5 | BIM Meets GIS | 6 min | Corner; the pinning and heat map animations are slide only |
| 4.6 | Recap | 2 min | Corner; full camera for the forum line |
| | **Total** | **~26 min** | |

- **Camera rule of thumb:** as in Module 1. A slide that shows something is never full camera. Full camera only for beats with no slide.
- **Cast:** Alex (uses and owns the twin), Sam (builds it, introduced in Module 3), Robin (city energy planner, first real scene here). All they/them.
- **Case facts used:** the chemistry building at 410 kWh/m² (Module 2's aggregate), the lab refit and new wing in 2035 (Module 2's lifecycle; designed 2033–2034 by the design team, sized from the twin's measured loads, which Module 2 calls the design twin), the 2019 BIM, Lab 3 is "Room C3.012" in BIM and the chemistry building is "Building 7" in the city model (Module 5 picks this up).
- **Module 2 owns** the classification by scale and "start from the question"; this module only calls back to it.
- **Module 6** picks up "on what terms" campus data is shared (data spaces). **Module 7** covers INSPIRE and the Data Act as policy.

---

*Script version: 1.1 · Last updated: 1 November 2026 (AEC: the twin feeds the 2035 refit design; IFC 4.3 for infrastructure)*
