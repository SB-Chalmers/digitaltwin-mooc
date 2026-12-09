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

Welcome to Module 4! So far we've mostly stayed inside one building. This week we zoom out, to the whole campus and the city around it. And we start with an email.

[SLIDE: Robin's email] `[CAM: off]`

You've met Robin, the energy planner at the city. Robin is working on the city's plan for district heating, and the campus is one of the network's biggest customers.

The energy company only sees the meter where the campus connects to its network, so it knows how much heat the whole campus uses, but not how that splits between buildings. So Robin emails the university: "Can you send us each building's heat demand, on our map, by March?"

It sounds like a simple request. Alex has the meters, and Sam, who you met in Module 3, has the twin. But Robin wants the data in the city's way of doing things: one number per building, every hour, placed on the city's map.

And that's where it gets tricky. Our twin knows a lot about what's happening inside the chemistry building. But it doesn't know where the building is on Robin's map.

[SLIDE: Three people, one twin] `[CAM: corner]`

So this is the first time the campus twin has to work for someone outside the university. And that's what this module is about: taking a twin of one building and making it fit into a much bigger picture, the campus and the city.

[SLIDE: This module] `[CAM: corner]`

We'll follow Sam as they work through Robin's request. First, getting the buildings in the right place on the map. Then working out how much detail Robin actually needs. Then the standards that let the campus and the city share data at all. And at the end, we'll see how the same data helps the design team planning the building's refit.

`[CAM: full]`

Let's start with the most basic question. Where exactly is the chemistry building?

---

## Video 4.2: Where Is It? [~5 min]

[SLIDE: Sam's first afternoon] `[CAM: off]`

To put the buildings on Robin's map, Sam first prepares the map data in GIS software, and then loads it into the twin. GIS stands for geographic information system. It's the kind of tool cities and planners use to work with maps and anything that has a location.

Sam starts with the city's base map, with the streets, blocks and the river.

Then Sam adds the campus buildings, straight from the BIM models. And they end up in the wrong place. One of them is out in the sea.

So what went wrong? The problem is that the BIM model, the city's map and Alex's phone all describe location in different ways.

The BIM model of the chemistry building was drawn from its own starting point. One corner of the building is zero, and everything else is measured from that corner. That's perfect for designing the building, but the model doesn't say where that corner is in the real world.

The city's map, on the other hand, uses Sweden's national grid. And Alex's phone uses GPS, which gives positions as latitude and longitude.

[SLIDE: Coordinate systems] `[CAM: corner]`

Each of these is called a coordinate reference system, or CRS for short. A coordinate is just a pair of numbers. The coordinate reference system tells you how to read those numbers: where they're measured from, in which direction, and in what units.

GPS gives positions as angles on a model of the whole earth, which is latitude and longitude. That's great for finding things anywhere in the world, but not so handy for measuring distances or areas.

A national grid, like the one we use in Sweden, flattens a part of the earth onto a flat map and measures everything in metres, east and north. That makes it easy to measure distances and areas. Most countries have their own.

And the BIM model has its own local system, which works perfectly inside the building, but doesn't connect to anything outside it.

Each of these works fine on its own. Problems come up when you mix them without realising it.

[SLIDE: Georeferencing] `[CAM: corner]`

The fix is called georeferencing, which means pinning the model to the right place on earth. To do that, Sam needs three things. One point where both the model's coordinates and the real-world coordinates are known, usually a corner of the building that's been surveyed. Which way is north. And the height, so the ground floor ends up at the right level.

Sam does that for each building, and they all move into the right place. Robin will never see this step, but if it's wrong, everything Robin gets will be in the wrong place.

[SLIDE: Vector and raster] `[CAM: off]`

While Sam works, you'll notice that the data on the map comes in two different forms, vector and raster.

Vector data describes individual things, using points, lines and shapes. A meter is a point. A heating pipe is a line. A building is a shape. And each of those things can carry information about itself, like the building's floor area or the pipe's size.

Raster data works differently. Think of a digital photo. If you zoom in far enough, it's a grid of small squares, the pixels, and each one has a colour. A raster map is the same kind of grid laid over an area, but instead of a colour, each square holds a value. The city's heat map is a good example. The city is divided into squares, and each square holds how much heat is used there. Elevation maps and satellite images work the same way.

So vector is good for things, like buildings and pipes, and raster is good for things that vary across an area, like heat use or height. Robin's heat map is a raster, the campus buildings are vectors, and Sam needs them to line up.

[SLIDE: Formats you'll meet] `[CAM: off]`

You'll come across a lot of file formats, and you can see the common ones on the slide, grouped by what kind of data they hold. You don't need to memorise them. What matters is knowing what kind of data you're looking at, because that decides what you can do with it.

[SLIDE: Where the data comes from] `[CAM: corner]`

So where does Sam get the city's data from? A lot of it is open. National mapping agencies, like Lantmäteriet in Sweden, publish maps, elevation data and building outlines, often as open data. And in the EU, there are rules that make public bodies share spatial data in common ways. We'll come back to that in Module 7.

`[CAM: full]`

So now the map and the buildings line up. The next question is how much detail Robin actually needs.

---

## Video 4.3: How Much Detail? [~5 min]

[SLIDE: Zoom out] `[CAM: off]`

In Module 2 we looked at detail in one dimension, time. That's how often the data is updated, and how finely you keep it over time. This week we add the other dimension, space. How big an area are you looking at, and how much detail do you need about each thing in it? Let's zoom out step by step and see what happens.

We'll start with a single fan. Here you're looking at one machine, in a lot of detail, down to its individual parts. If you want to know whether the fan is wearing out, you measure its vibration many times a second. And all of that data belongs to Alex.

Now zoom out to the chemistry building. Instead of one machine, there are hundreds of things, like rooms, ducts and sensors. You no longer need every detail of each one, and readings every minute are usually enough.

Zoom out again to the campus. Now there are twenty buildings and thousands of things. You stop looking at each thing on its own and start adding them up, for example the energy use of each building every fifteen minutes.

And then the city. There are thousands of buildings, and each one is just a simple block with one number per hour. And at this scale, most of the data isn't yours any more. The heating network belongs to the energy company, the map belongs to the city, and the terrain data comes from the national mapping agency.

[SLIDE: What changes as you zoom out] `[CAM: corner]`

So as you zoom out, a few things change at the same time. You cover a bigger area. You need less detail about each thing. There are many more things to keep track of. The data needs updating less often. And more and more of it belongs to other people.

Each scale needs its own level of detail. Things go wrong when you use data made for one scale to answer a question at another scale.

[SLIDE: One meter, two views] `[CAM: off]`

Let's see what that means for Robin's request.

Alex looks at the chemistry building's heat use every minute, right down to individual pieces of equipment, because that's how you find a fault. Robin is interested in the same heat, but as one number per building per hour. What matters most to Robin is the peak, on the coldest days of the year, because that's what the network has to be big enough to handle.

So Sam doesn't send Robin everything from the building management system. Sam adds up the meter readings for each building, for each hour, and sends that. Robin never sees a fan, and doesn't need to. The detailed data stays on campus.

So it's the same twin and the same meters, but two different views for two different scales.

[SLIDE: Picking the scale] `[CAM: off]`

When you're planning a twin, there are a few questions I'd ask, in this order. They're also part of this week's activity. Let's go through them with Robin's request.

The first question is: what's the question? Here, Robin wants to know how much heat each building will need, so the city can plan the district heating network.

The second question is: who's asking? It's the city, not the university. So the answer has to fit the city's map and the city's way of working.

Then, how much does it cover? Not one machine or one building, but the whole district. So each building can be a simple block.

How often does the answer change? The heat demand of a building changes slowly, over years. But the network has to cope with the coldest hour of the year. So Robin needs hourly data, not readings every minute.

And finally, who owns the data? The meters belong to the university, the network belongs to the energy company, and the map belongs to the city. So before any data moves, they need to agree on what's shared and how.

Put those answers together, and what Robin needs is a city-scale view, with simple buildings, hourly data, and clear agreements about sharing.

`[CAM: full]`

And that leads to the next problem. The city keeps its 3D model in one format, and the campus has its BIM models in another. So how do you get them to fit together?

---

## Video 4.4: Speaking the Same Language [~6 min]

[SLIDE: Speaking the same language] `[CAM: corner]`

For the campus data and the city's data to fit together, they need to follow the same rules. That's what standards are for. There are a lot of them, so I'll keep this practical, and for each one look at what problem it solves for Sam and Robin.

Underneath most GIS tools there's a family of ISO standards, which define basic things like coordinate systems and shapes. You'll rarely need to read them, so let's focus on the ones you'll actually run into.

[SLIDE: A picture or the data?] `[CAM: off]`

Then there's a group of standards from the Open Geospatial Consortium, or OGC. These are about getting spatial data from one system to another over the internet.

Say Sam asks the city's server for its buildings. There are two quite different things the server can send back.

With a Web Map Service, Sam gets back a picture, an image of the map. That's fine to look at, but you can't ask it anything, because it's just pixels.

With a Web Feature Service, or its newer version called OGC API Features, Sam gets the buildings themselves as data. Each building comes with its shape and its information. So now Sam can ask: give me every building on campus, with its floor area and the year it was built.

And if Robin's colleagues want to look around the whole city in 3D in a web browser, there's a standard called 3D Tiles. It sends the city in small pieces, with more detail where you're looking, a bit like a map app loads more detail as you zoom in.

So in short: a map service gives you a picture, a feature service gives you the data, and 3D Tiles lets you look around in 3D.

[SLIDE: CityGML] `[CAM: corner]`

Now the city's 3D model itself. A lot of cities keep theirs in a format called CityGML, which is also an OGC standard. There's a lighter version of it too, called CityJSON.

What makes CityGML different from, say, a 3D model in a computer game is that it has meaning. A building isn't just a set of triangles. The model knows it's a building, with a roof, walls and a ground floor, and it can store information like its height, what it's used for and when it was built. Roads, terrain, water and trees are in there too. That's why you can ask a city model questions, not just look at it.

[SLIDE: Level of detail] `[CAM: off]`

CityGML also has an idea that's really useful when you think about scale. It's called level of detail, or LoD.

Let's look at the chemistry building. At LoD0, it's just the outline of the building on the ground. At LoD1, it's a simple block, the outline pushed up to the building's height. LoD2 adds the real shape of the roof. LoD3 adds windows, doors and things on the outside, like the ventilation units on the roof. And the latest version of CityGML can also describe the spaces inside, like the labs.

So which one do you need? For Robin's heat plan, LoD1 is enough, as long as each block has the right information, like floor area, year built and heat demand. Alex's twin, on the other hand, needs the rooms. More detail isn't automatically better. You pick the level that answers your question.

[SLIDE: An open urban platform] `[CAM: corner]`

There's one more standard I want to mention, because it's about how a city puts all of this together. It was written by a group of European cities and companies, and published through the German standards body. It describes what an open urban data platform should look like.

It describes the platform in layers, from the data sources at the bottom to the apps people use at the top, with open connections between them. The idea is that the campus, the energy company and the city can all connect to the same platform, instead of emailing files to each other. So instead of a one-off spreadsheet, Robin could get data that stays up to date.

[SLIDE: IFC and CityGML] `[CAM: corner]`

So how does all this relate to BIM?

IFC, the standard format for BIM, describes how a building is put together, every wall, duct and room, down to the last socket. CityGML describes the city, with its buildings, roads and terrain, and how they're used. The two overlap in one place, and that's the building.

And it's not only buildings any more. The latest version of IFC also covers bridges, roads, railways and ports, so the same thing happens with infrastructure. There, the overlap is the bridge or the road.

`[CAM: full]`

So can Sam just take the chemistry building's BIM model and drop it straight into the city model?

---

## Video 4.5: BIM Meets GIS [~6 min]

[SLIDE: Can we just drop it in?] `[CAM: corner]`

So Sam has the city's map in the right coordinate system, and knows how much detail Robin needs. Can Sam now just drop the BIM models onto the city's map? Not without some work. Let's look at why.

[SLIDE: Where BIM and GIS don't match] `[CAM: corner]`

BIM and GIS were made by different people for different jobs, so they don't match up in a few ways.

First, location. As we saw earlier, the BIM model uses its own local reference system, while the city's map uses the national grid. The file format BIM models use, IFC, does have a place to store where the building is on earth. But someone has to fill it in, and for the chemistry building, nobody did.

Second, units and detail. BIM models are usually drawn in millimetres, while the city's map works in metres. And a BIM model includes every door and every pipe. The BIM model of the chemistry building on its own is bigger than the city's model of the whole neighbourhood.

Third, BIM is mostly about the inside of a building. GIS is mostly about the outside, and the ground around it.

Fourth, names. The same room has a different name and a different ID in each model. We'll look more into that in Module 5.

And fifth, purpose. The BIM model was made to construct the building. The city's model was made to plan the city. Neither was made with the other in mind.

[SLIDE: Pinning the building] `[CAM: off]`

So what does Sam do? Three steps.

First, Sam places the building on the map. That's the georeferencing we talked about earlier: one corner that's been surveyed, which way is north, and how height is measured. Small mistakes matter here. Get the height wrong and the building floats above the street. Get the angle a little wrong and the heating pipe misses the substation, which is where the building connects to the district heating network.

Second, Sam simplifies the building for the city. Robin doesn't need to see the lab equipment. So Sam publishes a simple version: the outside shape with its roof, which is the same level of detail as the rest of the city's model, plus the information Robin asked for. The full BIM model stays on campus, where Alex uses it.

Finally, Sam keeps the two versions connected. So when something changes in the detailed model on campus, the simple one on the city's map can be updated too.

[SLIDE: Robin's answer] `[CAM: off]`

And that's how Sam answers Robin's email. Every campus building is on the city's map, with its heat demand for every hour, including the coldest weeks of winter.

And one building stands out. Remember the chemistry building from Module 2? It uses far more heat per square metre than the other buildings on campus. All that lab ventilation means it needs hotter water than the city's network wants to deliver in the future.

But the university already plans to refit the chemistry labs, and that plan is kept in the twin along with the building's other records. So Robin waits. There's no point upgrading the substation for labs that are about to change.

[SLIDE: The twin feeds the refit] `[CAM: off]`

And the twin helps with that refit too, long before any building work starts.

A couple of years before the refit, a design team starts planning it: an architect, and engineers for the heating, the ventilation and the structure. By then, the twin has years of measurements. It knows how much heating and ventilation each lab actually needed, winter after winter. So when the engineers size the new systems, they can start from real measurements. Without them, they'd have to rely on standard estimates, usually with extra margin added just in case.

The design team's model then goes onto the city's map the same way Sam's did. But instead of meter readings, it carries a forecast. So Robin can see what the refitted building will need, and upgrade the substation once, for the building that's coming.

So the design team and the city are using the same twin before anything is built. In Module 2 we called that a design twin.

[SLIDE: Same twin, other questions] `[CAM: corner]`

And once the campus is on the map, the same twin can help with other questions too. Which roofs are good for solar panels. What a new building would affect around it. How people find their way around campus. Or which buildings are at risk when heavy rain floods the streets.

Each of those is a question about where things are. The building twin on its own couldn't answer any of them.

---

## Video 4.6: Recap [~2 min]

[SLIDE: Key takeaways] `[CAM: corner]`

Let's wrap up with three things from this module.

First, a twin needs to know where things are. A coordinate reference system tells you how to read a location, and georeferencing places a model in the right spot on the map. If those don't match, the buildings end up in the wrong place.

Second, start from the question, and let it decide the scale. As you zoom out from a room to a city, the area grows, the detail drops, the data changes more slowly, and more organisations own a piece of it.

Third, standards are what let the pieces fit together. There's one family of standards for city models, another for building models, and shared web services to pass data between them.

And a twin rarely serves just one person. Sam built it, Alex uses it every day, and Robin asked it a question from the city. And the same data helped the design team plan the refit.

[SLIDE: Next: Module 5] `[CAM: corner]`

But there's still something missing. Everything now lines up on the map. But the same lab has a different name in each system: one in the building management system, another in the BIM model, and another in the city's model. The twin doesn't know they're all the same place.

Sam works on that in Module 5, when we look at ontologies.

[SLIDE: Before you move on] `[CAM: corner]`

Before that, there are the readings, the practice quiz and this week's activity. Take a question from your own work and run it through the questions we used for Robin's request. Post your answers in the forum. Then do the graded quiz.

`[CAM: full]`

And if you work at a city, like Robin, I'd love to hear what data you'd want from a campus like ours.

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

*Script version: 1.2 · Last updated: 3 December 2026 (rehearsed in Sanjay's spoken voice before recording)*
