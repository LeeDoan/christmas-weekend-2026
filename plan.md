# Christmas Weekend Itinerary Web App (Dec 25–28, 2026) — Design & Build Plan

## 1. Visual & Aesthetic Direction (Inspired by *Munich, then Malta*)
* **Theme & Palette**: Deep midnight winter-sky canvas (`#0e1525`) with a subtle animated starry night-sky header gradient, high-contrast warm cream/alabaster pill controls (`#f8fafc`), emerald (`#34d399`) uppercase time/location metadata, and warm gold (`#fbbf24`) activity accents.
* **Typography**: Bold rounded display headings (`Outfit` / `Plus Jakarta Sans`) paired with clean, legible body text (`Inter` / `Montserrat`).
* **Mobile-First Layout**: Single-column thumb-friendly mobile shell (`max-width: 480px` centered on desktop, or responsive 2-column split on wide screens) with zero horizontal overflow.

## 2. Graphical Representations & Interactive Components
* **Participant Avatar Strip**: Color-coded circular monogram badges for every attendee (**Lee**, **Ryan**, **Mom**, **Bear**, **Liz**, **David**, **Linden**, **Liz's Parents**, **Wilson**). Tapping an avatar filters or highlights their events across the weekend.
* **Circular Date Selector Pills**: Horizontal strip for **FRI 25**, **SAT 26**, **SUN 27**, **MON 28** (active day in crisp cream, inactive outlined, gold indicator dots for anchor events) plus a segmented pill toggle (**Timeline** / **Overview**).
* **Graphical Weekend Rhythm & Transit Visuals**:
  * **Daily Energy & Crowd/Sensory Meter** (especially helpful for Saturday's family gathering with Linden's sensory/anxiety considerations).
  * **Neighborhood Route SVG Diagram** showing movement across **301 W 53rd (Hell's Kitchen)** → **Central Park** → **Times Square (RiseNYC)** → **Dim Sum** → **Dang-Crane Residence** → **Blue Man Group (Astor Place)** → **Airport**.
  * **Countdown / Live "Next Up" Banner** and visual **Flight & Showtime Progress Bars**.
* **Interactive Activity Cards**:
  * Expandable details (addresses, Google Maps deep links, seating/ticket notes like *Blue Man Group Orch Row S*, and Linden-friendly hosting notes).
  * Interactive **Checklist & Prep Drawer** (persisted in `localStorage`) for gifts, Bear's walk/care, and travel readiness.

## 3. Chronological Schedule (Dec 25–28, 2026)
* **Fri, Dec 25 (Christmas Day — Mom Arrives)**: Mom (Kim Chi Ton, Delta `GVVL23`, `MCO → LGA`) lands & arrives ~12:00 PM → Rest & settle in at 301 W 53rd → Christmas dinner & cozy evening.
* **Sat, Dec 26 (Boxing Day — Family "Christmas Morning")**: Morning walk with Bear in Central Park → Liz, David, Linden, Liz's parents & Wilson arrive for **Christmas Morning** (tree, stockings, & gift exchange; grown-up games held until after Linden's bedtime) → RiseNYC in Times Square → Late lunch (Dim Sum) → Afternoon/evening hang or game night.
* **Sun, Dec 27 (Blue Man Group & Lee/Ryan's Departure)**: Morning breakfast with Mom → Drop Mom at Liz & David's by 9:30 AM → Blue Man Group at 11:00 AM (Orch Section, Row S) → Head to JFK ~1:00 PM for Lee & Ryan's flight `DL 9357` (KLM `KL 642`, `JFK → AMS`, Boeing 787-10, Conf `GLSUGB`, Seats `12H, 12K`) departing 5:00 PM.
* **Mon, Dec 28 (Departures)**: Mom (`GVVL23`, `JFK → MCO`, carry-on) & Liz's parents depart on 9:00 AM flight.

## 4. Technical Architecture & Verification
* **Location**: `/Users/leedoan/Library/CloudStorage/GoogleDrive-lee.n.doan@gmail.com/My Drive/07. Shared AI/Doan Clan/christmas-weekend-2026/`
* **Files**: `index.html`, `styles.css`, `data.js`, `app.js` (zero build step, instant local & mobile preview).
* **Verification**: Test in browser at mobile (`390×844`) and desktop viewports, verify all interactive toggles, avatar filters, and `localStorage` checklist persistence.
