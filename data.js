window.ITINERARY_DATA = {
  title: "NYC Christmas Weekend",
  subtitle: "Dec 25 – Dec 28, 2026 · Doan & Dang-Crane Clan",
  homeBase: {
    name: "301 W 53rd St, Apt 25K",
    neighborhood: "Hell's Kitchen / Midtown West",
    mapsUrl: "https://maps.google.com/?q=301+W+53rd+St,+New+York,+NY+10019"
  },
  participants: [
    { id: "lee", name: "Lee Doan", initials: "L", color: "#38bdf8", role: "Host", avatar: "assets/avatars/lee.jpg" },
    { id: "ryan", name: "Ryan Doan", initials: "R", color: "#818cf8", role: "Host", avatar: "assets/avatars/ryan.jpg" },
    { id: "kathy", name: "Kathy Doan", initials: "K", color: "#c084fc", role: "Sister", avatar: "assets/avatars/kathy.jpg" },
    { id: "mom", name: "Kim Chi Ton (Mom)", initials: "M", color: "#f472b6", role: "Guest of Honor", avatar: "assets/avatars/mom.jpg" },
    { id: "bear", name: "Bearacles", initials: "B", color: "#fb923c", role: "Good Boy", avatar: "assets/avatars/bear.jpg" },
    { id: "liz", name: "Elizabeth Dang", initials: "E", color: "#34d399", role: "Cousin", avatar: "assets/avatars/liz.jpg" },
    { id: "david", name: "David Crane", initials: "D", color: "#a78bfa", role: "Cousin", avatar: "assets/avatars/david.jpg" },
    { id: "linden", name: "Linden Crane", initials: "Ln", color: "#fbbf24", role: "VIP Kiddo", avatar: "assets/avatars/linden.jpg" },
    { id: "loc", name: "Loc Dang", initials: "Lo", color: "#2dd4bf", role: "Liz's Dad", avatar: "assets/avatars/loc.jpg" },
    { id: "huong", name: "Huong Ton", initials: "H", color: "#22d3ee", role: "Liz's Mom", avatar: "assets/avatars/huong.jpg" },
    { id: "wilson", name: "Wilson Dang", initials: "W", color: "#f87171", role: "Liz's Brother" },
    { id: "anvi", name: "Anvi Ton", initials: "A", color: "#fb7185", role: "Cousin", avatar: "assets/avatars/anvi.jpg" },
    { id: "scott", name: "Scott Mansfield", initials: "S", color: "#60a5fa", role: "Anvi's Boyfriend", avatar: "assets/avatars/scott.jpg" }
  ],
  flights: [
    {
      id: "mom-flight",
      traveler: "Kim Chi Ton (Mom)",
      airline: "Delta Air Lines",
      tripType: "Main Basic (NE) · Carry-On Only",
      confirmation: "GVVL23",
      skymiles: "9292837102",
      legs: [
        {
          label: "Inbound · Fri Dec 25 · DL 1573 (Airbus A321)",
          from: "MCO",
          fromCity: "Orlando (Term B) · 8:15 AM",
          to: "LGA",
          toCity: "LaGuardia (Term C) · 10:53 AM",
          timeNote: "Lands 10:53 AM at LGA (rebooked earlier; 2h 38m nonstop)",
          status: "Flight Rebooked / On Time"
        },
        {
          label: "Return · Mon Dec 28 · DL 2019 (Airbus A321neo)",
          from: "JFK",
          fromCity: "New York JFK (Term 4) · 9:10 AM",
          to: "MCO",
          toCity: "Orlando (Term B) · 12:13 PM",
          timeNote: "Departs 9:10 AM from JFK Term 4 (3h 03m nonstop) · Kim Chi, Huong & Loc",
          status: "On Time · Same flight for Huong, Loc & Kim Chi"
        }
      ]
    },
    {
      id: "lee-ryan-flight",
      traveler: "Lee & Ryan Doan",
      airline: "Delta DL 9357 (op. by KLM KL 642)",
      tripType: "International · Boeing 787-10",
      confirmation: "GLSUGB",
      seats: "12H, 12K (Premium Comfort)",
      legs: [
        {
          label: "Outbound · Sun Dec 27",
          from: "JFK",
          fromCity: "New York JFK",
          to: "AMS",
          toCity: "Amsterdam",
          timeNote: "Departs 5:00 PM · Head to JFK ~1:00 PM",
          status: "Confirmed · Premium Comfort"
        }
      ]
    },
    {
      id: "anvi-scott-flight",
      traveler: "Anvi Ton & Scott Mansfield",
      airline: "American Airlines",
      tripType: "Main Cabin · CapOne H-N-D484B4",
      confirmation: "UWAQQK",
      legs: [
        {
          label: "Outbound · Sat Dec 26 · AA 471 (Nonstop · 3h 06m)",
          from: "LGA",
          fromCity: "New York LGA · 6:56 PM",
          to: "MCO",
          toCity: "Orlando · 10:02 PM",
          timeNote: "Departing for LGA at 3:00 PM (6:56 PM flight)",
          status: "Confirmed · Main Cabin"
        },
        {
          label: "Return · Mon Jan 4 · AA 3123 (Nonstop · 2h 44m)",
          from: "MCO",
          fromCity: "Orlando · 6:10 PM",
          to: "LGA",
          toCity: "New York LGA · 8:54 PM",
          timeNote: "Returns Mon, Jan 4, 2027",
          status: "Confirmed · Main Cabin"
        }
      ]
    }
  ],
  days: [
    {
      id: "fri-25",
      dow: "FRI",
      dayNum: "25",
      fullDate: "Friday, Dec 25",
      theme: "Christmas Day · Mom Arrives",
      hasDot: true,
      energyLevel: 45,
      energyBoxes: 3,
      sensoryLevel: "Festive & Relaxed",
      weatherHint: "36°F · Crisp Winter Day",
      summary: "Mom lands at LGA at 10:53 AM (DL 1573), settles in at 301 W 53rd, then a 2:00 PM Bear walk to 30 Rock & Bryant Park before Christmas dinner.",
      events: [
        {
          id: "fri-arrive",
          time: "10:53 AM",
          endTime: "12:00 PM",
          durationMins: 67,
          category: "transit",
          flightId: "mom-flight",
          websiteUrl: "https://www.delta.com/",
          websiteLabel: "Delta.com",
          title: "Mom Lands at LGA (DL 1573) → 301 W 53rd",
          meta: "FRI DEC 25 · 10:53 AM · MCO 8:15A → LGA TERM C",
          location: "LGA Term C → 301 W 53rd St",
          mapsUrl: "https://maps.google.com/?q=LaGuardia+Airport+Terminal+C,+Queens,+NY",
          description: "Kim Chi Ton lands on Delta DL 1573 (Airbus A321, Conf GVVL23, carry-on only) — note: Delta automatically rebooked this flight earlier (arriving 10:53 AM, at Apt 25K ~11:45 AM).",
          badge: "GVVL23",
          participants: ["lee", "ryan", "kathy", "mom", "bear"],
          tips: ["DL 1573 departs MCO Term B at 8:15 AM, lands LGA Term C at 10:53 AM", "Carry-on only — quick pickup or cab to 301 W 53rd", "Exit-right walk protocol if taking Bear out together"]
        },
        {
          id: "fri-rest",
          time: "12:00 PM",
          endTime: "2:00 PM",
          durationMins: 120,
          category: "home",
          title: "Settle In & Midday Rest at Home",
          meta: "FRI DEC 25 · 12:00 PM · APT 25K",
          location: "301 W 53rd St, Apt 25K",
          description: "Unpack, hot tea, and unhurried family catch-up at home before heading out for the afternoon Bear walk.",
          participants: ["lee", "ryan", "kathy", "mom", "bear"],
          tips: ["Quick recharge ahead of 2:00 PM walk"]
        },
        {
          id: "fri-bear-walk",
          time: "2:00 PM",
          endTime: "4:30 PM",
          durationMins: 150,
          category: "outdoors",
          websiteUrl: "https://bryantpark.org/",
          websiteLabel: "Bryant Park",
          title: "Bear Walk · 30 Rock Tree & Bryant Park Village",
          meta: "FRI DEC 25 · 2:00 PM · MIDTOWN",
          location: "30 Rock Plaza → Bryant Park",
          mapsUrl: "https://maps.google.com/?q=Rockefeller+Center+Christmas+Tree,+New+York,+NY",
          description: "Christmas afternoon walk with Bearacles to see the Rockefeller Center Christmas Tree, then stroll down to Bryant Park's Winter Village.",
          badge: "Christmas Walk",
          participants: ["lee", "ryan", "kathy", "mom", "bear"],
          tips: [
            "Exit-right walk protocol on 53rd St with Bear",
            "~10 min walk from 301 W 53rd to 30 Rock Plaza, then south to Bryant Park (42nd St)",
            "Dress warmly (36°F) and mind Bear around busy holiday crowds"
          ]
        },
        {
          id: "fri-dinner",
          time: "6:30 PM",
          endTime: "8:30 PM",
          durationMins: 120,
          category: "dining",
          title: "Christmas Dinner",
          meta: "FRI DEC 25 · 6:30 PM · HOME / MIDTOWN",
          location: "Midtown West (Home or Nearby)",
          description: "Cozy Christmas evening dinner for Lee, Ryan, Kathy, and Mom.",
          participants: ["lee", "ryan", "kathy", "mom"],
          tips: ["Confirm if dining in or reserving a quiet Christmas Day spot nearby"]
        },
        {
          id: "fri-games",
          time: "8:30 PM",
          endTime: "10:30 PM",
          durationMins: 120,
          category: "home",
          title: "Christmas Evening Board Games",
          meta: "FRI DEC 25 · 8:30 PM · APT 25K",
          location: "301 W 53rd St, Apt 25K",
          description: "Cozy post-dinner board game night at home with Lee, Ryan, Kathy, and Mom.",
          badge: "Game Night",
          participants: ["lee", "ryan", "kathy", "mom"],
          tips: ["Keep it light and festive ahead of Saturday morning's Bear walk & Boxing Day Christmas Morning"]
        }
      ]
    },
    {
      id: "sat-26",
      dow: "SAT",
      dayNum: "26",
      fullDate: "Saturday, Dec 26",
      theme: "Boxing Day · Family Christmas Morning",
      hasDot: true,
      energyLevel: 90,
      energyBoxes: 4,
      sensoryLevel: "Linden-Aware Pacing",
      weatherHint: "38°F · Clear & Brisk",
      summary: "Main family celebration! Christmas Morning at 301 W 53rd with the whole crew, followed by RiseNYC and lunch at Szechuan Mountain House.",
      events: [
        {
          id: "sat-bear",
          time: "8:30 AM",
          endTime: "9:45 AM",
          durationMins: 75,
          category: "outdoors",
          websiteUrl: "https://www.centralparknyc.org/",
          websiteLabel: "Central Park",
          title: "Central Park Morning Walk with Bear",
          meta: "SAT DEC 26 · 8:30 AM · CENTRAL PARK",
          location: "Central Park South / Columbus Circle",
          mapsUrl: "https://maps.google.com/?q=Columbus+Circle,+New+York,+NY",
          description: "Brisk morning stroll with Bearacles before the cousins arrive.",
          participants: ["lee", "ryan", "kathy", "mom", "bear"],
          tips: ["Remember Bear's exit-right protocol on 53rd St", "Return by 9:45 AM to prep for guests"]
        },
        {
          id: "sat-xmas",
          time: "10:00 AM",
          endTime: "1:00 PM",
          durationMins: 180,
          category: "family",
          title: "Family \"Christmas Morning\" & Gift Exchange",
          meta: "SAT DEC 26 · 10:00 AM · 301 W 53RD",
          location: "301 W 53rd St, Apt 25K",
          mapsUrl: "https://maps.google.com/?q=301+W+53rd+St,+New+York,+NY+10019",
          description: "Everyone gathers at Lee & Ryan's for Christmas Morning! Tree, coffee, pastries, and gift exchange with Kathy, Anvi, Scott, Liz, David, Linden, Liz's parents, and Wilson.",
          badge: "Main Event",
          participants: ["lee", "ryan", "kathy", "mom", "bear", "liz", "david", "linden", "loc", "huong", "wilson", "anvi", "scott"],
          tips: [
            "Anvi & Scott join for Christmas Morning & RiseNYC before heading to LGA at 3:00 PM",
            "Linden note: Familiar faces only — keep the pace warm and low-pressure",
            "Save grown-up games for evening after Linden's bedtime so he doesn't feel left out",
            "Liz & David are bringing Christmas gifts they held from Dec 19"
          ]
        },
        {
          id: "sat-risenyc",
          time: "1:00 PM",
          endTime: "2:30 PM",
          durationMins: 90,
          category: "activity",
          websiteUrl: "https://www.riseny.com/",
          websiteLabel: "RiseNY.com",
          title: "RiseNYC in Times Square",
          meta: "SAT DEC 26 · 1:00 PM · TIMES SQUARE",
          location: "RiseNY · 160 W 45th St",
          mapsUrl: "https://maps.google.com/?q=RiseNY+160+W+45th+St,+New+York,+NY",
          description: "Immersive NYC museum & soaring flying-theater ride over the skyline. Easy walk down from 53rd St.",
          badge: "Book Tickets",
          participants: ["lee", "ryan", "kathy", "mom", "liz", "david", "linden", "loc", "huong", "wilson", "anvi", "scott"],
          tips: ["~10 min walk from 301 W 53rd", "Check timed-entry availability for the group"]
        },
        {
          id: "sat-dimsum",
          time: "2:30 PM",
          endTime: "4:15 PM",
          durationMins: 105,
          category: "dining",
          websiteUrl: "https://www.szechuanmountainhouse.com/",
          websiteLabel: "Mountain House",
          title: "Late Lunch · Szechuan Mountain House",
          meta: "SAT DEC 26 · 2:30 PM · HELL'S KITCHEN",
          location: "353 W 46th St (Proposed)",
          mapsUrl: "https://maps.google.com/?q=Szechuan+Mountain+House+353+W+46th+St,+New+York,+NY+10036",
          description: "Proposed family-style Sichuan lunch at Szechuan Mountain House (353 W 46th St, Restaurant Row) — a quick 5-minute walk from RiseNYC.",
          badge: "Proposed",
          participants: ["lee", "ryan", "kathy", "mom", "liz", "david", "linden", "loc", "huong", "wilson"],
          tips: ["353 W 46th St (between 8th & 9th Ave, ~5 min walk from RiseNYC)", "Reserve a large table for 9 (or check walk-in wait for 2:30 PM)"]
        },
        {
          id: "sat-anvi-scott-depart",
          time: "3:00 PM",
          endTime: "3:30 PM",
          durationMins: 30,
          category: "transit",
          flightId: "anvi-scott-flight",
          websiteUrl: "https://www.aa.com/",
          websiteLabel: "AA.com",
          title: "Anvi & Scott Head to LGA (AA 471)",
          meta: "SAT DEC 26 · 3:00 PM · TO LAGUARDIA",
          location: "LGA → Orlando (MCO)",
          mapsUrl: "https://maps.google.com/?q=LaGuardia+Airport,+Queens,+NY",
          description: "Anvi Ton & Scott Mansfield head to LaGuardia at 3:00 PM for American Airlines AA 471 (LGA 6:56 PM → MCO 10:02 PM, Conf UWAQQK).",
          badge: "UWAQQK",
          participants: ["anvi", "scott"],
          tips: ["AA Conf: UWAQQK · Capital One Travel: H-N-D484B4", "AA 471 departs LGA 6:56 PM, arrives MCO 10:02 PM", "Return flight AA 3123 on Mon Jan 4, 2027"]
        },
        {
          id: "sat-hang",
          time: "5:00 PM",
          endTime: "9:00 PM",
          durationMins: 240,
          category: "home",
          title: "Evening Hang & Late Game Night",
          meta: "SAT DEC 26 · 5:00 PM · 301 W 53RD / DANG-CRANE",
          location: "301 W 53rd or 53 Lispenard St",
          description: "Afternoon decompression and relaxed evening hang. Grown-up board/card games start once Linden is asleep.",
          participants: ["lee", "ryan", "kathy", "mom", "liz", "david", "linden", "loc", "huong", "wilson"],
          tips: ["Flexible based on Linden's energy & Mom's rest needs"]
        }
      ]
    },
    {
      id: "sun-27",
      dow: "SUN",
      dayNum: "27",
      fullDate: "Sunday, Dec 27",
      theme: "Blue Man Group & JFK Departure",
      hasDot: true,
      energyLevel: 65,
      energyBoxes: 3,
      sensoryLevel: "Timed Transitions",
      weatherHint: "39°F · Partly Cloudy",
      summary: "Morning breakfast with Mom, 9:30 AM hand-off for Blue Man Group, then Lee & Ryan head to JFK for Amsterdam.",
      events: [
        {
          id: "sun-breakfast",
          time: "8:15 AM",
          endTime: "9:15 AM",
          durationMins: 60,
          category: "dining",
          title: "Morning Breakfast with Mom",
          meta: "SUN DEC 27 · 8:15 AM · MIDTOWN WEST",
          location: "Home or Neighborhood Cafe",
          description: "Unhurried breakfast together before heading to Liz & David's. (Liz's group is skipping group breakfast to keep morning calm.)",
          participants: ["lee", "ryan", "kathy", "mom"],
          tips: ["Pack Mom's overnight bag if she's staying at Liz's Sunday night ahead of Mon 9 AM flight"]
        },
        {
          id: "sun-dropoff",
          time: "9:30 AM",
          endTime: "10:15 AM",
          durationMins: 45,
          category: "transit",
          title: "Drop Mom at Liz & David's",
          meta: "SUN DEC 27 · 9:30 AM · DANG-CRANE HOME",
          location: "53 Lispenard St, Tribeca",
          mapsUrl: "https://maps.google.com/?q=53+Lispenard+St,+New+York,+NY+10013",
          description: "Drop-off by 9:30 AM sharp so the group has plenty of buffer to reach Astor Place by 10:30 AM.",
          badge: "Hard Cutoff",
          participants: ["lee", "mom", "liz", "david", "loc", "huong", "wilson"],
          tips: ["Target arrival at Liz & David's: 9:30 AM"]
        },
        {
          id: "sun-bluemangroup",
          time: "11:00 AM",
          endTime: "1:00 PM",
          durationMins: 120,
          category: "activity",
          websiteUrl: "https://www.blueman.com/holiday-tour/buy-tickets",
          websiteLabel: "BlueMan.com",
          title: "Blue Man Group Holiday Tour",
          meta: "SUN DEC 27 · 11:00 AM · ASTOR PLACE",
          location: "Astor Place Theatre · 434 Lafayette St",
          mapsUrl: "https://maps.google.com/?q=Astor+Place+Theatre+434+Lafayette+St,+New+York,+NY",
          description: "Matinee show with David, Liz, Wilson, and Liz's parents. Mom's seat is right next to David & Liz in Orchestra Row S.",
          badge: "Orch · Row S",
          participants: ["mom", "liz", "david", "loc", "huong", "wilson"],
          tips: ["Arrive by 10:30 AM for seating", "Orchestra Section, Row S confirmed by David"]
        },
        {
          id: "sun-jfk",
          time: "1:00 PM",
          endTime: "3:00 PM",
          durationMins: 120,
          category: "transit",
          title: "Lee & Ryan Head to JFK Airport",
          meta: "SUN DEC 27 · 1:00 PM · MIDTOWN → JFK",
          location: "JFK International Airport",
          mapsUrl: "https://maps.google.com/?q=JFK+International+Airport,+Queens,+NY",
          description: "Leave Manhattan around 1:00 PM for international check-in, bags, and lounge time before the 5:00 PM flight.",
          participants: ["lee", "ryan"],
          tips: ["Confirm Bear's care/boarding handoff before departing 301 W 53rd"]
        },
        {
          id: "sun-flight",
          time: "5:00 PM",
          endTime: "12:10 AM",
          durationMins: 180,
          category: "flight",
          flightId: "lee-ryan-flight",
          websiteUrl: "https://www.delta.com/",
          websiteLabel: "Delta.com",
          title: "Flight DL 9357 / KLM KL 642 (JFK → AMS)",
          meta: "SUN DEC 27 · 5:00 PM · BOEING 787-10",
          location: "JFK → Amsterdam (AMS)",
          description: "Delta DL 9357 operated by KLM KL 642. Confirmation GLSUGB · Seats 12H, 12K (Premium Comfort).",
          badge: "GLSUGB",
          participants: ["lee", "ryan"],
          tips: ["Confirmation: GLSUGB", "Seats: 12H, 12K (Premium Comfort)", "Arrives AMS Mon Dec 28"]
        }
      ]
    },
    {
      id: "mon-28",
      dow: "MON",
      dayNum: "28",
      fullDate: "Monday, Dec 28",
      theme: "Return Flights Home",
      hasDot: false,
      energyLevel: 25,
      energyBoxes: 1,
      sensoryLevel: "Early Departure",
      weatherHint: "37°F · Morning Chill",
      summary: "Kim Chi Ton, Huong Ton, and Loc Dang fly home together on Delta DL 2019 (JFK Term 4 at 9:10 AM → MCO Term B at 12:13 PM).",
      events: [
        {
          id: "mon-prep",
          time: "7:00 AM",
          endTime: "8:30 AM",
          durationMins: 90,
          category: "transit",
          title: "Morning Airport Departure Prep",
          meta: "MON DEC 28 · 7:00 AM · TO JFK TERM 4",
          location: "53 Lispenard St → JFK Term 4",
          mapsUrl: "https://maps.google.com/?q=JFK+Terminal+4,+Queens,+NY",
          description: "Kim Chi Ton can head to 53 Lispenard St beforehand or travel directly with Huong Ton & Loc Dang to JFK Terminal 4. Carry-on only.",
          participants: ["mom", "loc", "huong"],
          tips: ["Carry-on only — no checked bag drop needed", "Arrive at JFK Terminal 4 by ~7:45 AM"]
        },
        {
          id: "mon-flight",
          time: "9:10 AM",
          endTime: "12:13 PM",
          durationMins: 183,
          category: "flight",
          flightId: "mom-flight",
          websiteUrl: "https://www.delta.com/",
          websiteLabel: "Delta.com",
          title: "Kim Chi, Huong & Loc Fly Home (DL 2019 · JFK → MCO)",
          meta: "MON DEC 28 · 9:10 AM · JFK TERM 4 → MCO TERM B",
          location: "JFK Term 4 → MCO Term B",
          description: "Delta DL 2019 (Airbus A321neo, 3h 03m nonstop, Conf GVVL23): Kim Chi Ton, Huong Ton, and Loc Dang depart JFK Terminal 4 at 9:10 AM and arrive Orlando (MCO) Terminal B at 12:13 PM.",
          badge: "GVVL23",
          participants: ["mom", "loc", "huong"],
          tips: [
            "Delta DL 2019 · Airbus A321neo · 3h 03m nonstop",
            "Departs JFK Term 4 at 9:10 AM · Arrives MCO Term B at 12:13 PM",
            "Kim Chi Conf: GVVL23 · SkyMiles #9292837102 · Carry-on only"
          ]
        }
      ]
    }
  ],
  routeNodes: [
    { id: "home", label: "301 W 53rd St", sub: "Home Base · Apt 25K", lat: 40.7644, lng: -73.9849, color: "#fbbf24", airport: false, days: ["FRI 25", "SAT 26", "SUN 27"] },
    { id: "park", label: "Central Park", sub: "Morning Bear Walk", lat: 40.7681, lng: -73.9819, color: "#34d399", airport: false, days: ["SAT 26"] },
    { id: "rock", label: "30 Rock & Bryant Park", sub: "Christmas Afternoon Walk", lat: 40.7587, lng: -73.9787, color: "#34d399", airport: false, days: ["FRI 25"] },
    { id: "tsq", label: "Times Square · RiseNYC", sub: "Sat 1:00 PM Ride", lat: 40.7574, lng: -73.9849, color: "#34d399", airport: false, days: ["SAT 26"] },
    { id: "dimsum", label: "Szechuan Mountain House", sub: "Sat 2:30 PM Lunch", lat: 40.7606, lng: -73.9892, color: "#f472b6", airport: false, days: ["SAT 26"] },
    { id: "astor", label: "Astor Place · Blue Man Group", sub: "Sun 11:00 AM Show", lat: 40.7292, lng: -73.9916, color: "#34d399", airport: false, days: ["SUN 27"] },
    { id: "liz", label: "Liz & David's Place", sub: "53 Lispenard St, Tribeca", lat: 40.7192, lng: -74.0036, color: "#fbbf24", airport: false, days: ["SAT 26", "SUN 27"] },
    { id: "lga", label: "LGA Airport", sub: "Fri Inbound · Sat Anvi/Scott", lat: 40.7769, lng: -73.8740, color: "#38bdf8", airport: true, days: ["FRI 25", "SAT 26"] },
    { id: "jfk", label: "JFK Airport", sub: "Sun AMS · Mon Return", lat: 40.6413, lng: -73.7781, color: "#38bdf8", airport: true, days: ["SUN 27", "MON 28"] }
  ],
  checklist: [
    { id: "c1", text: "Check in Mom's Delta flight (GVVL23 · Thu Dec 24)", cat: "Flights", done: false },
    { id: "c2", text: "Check in Lee & Ryan DL 9357 / KL 642 (GLSUGB · Sat Dec 26)", cat: "Flights", done: false },
    { id: "c3", text: "Wrap & stage gifts under tree for Boxing Day Christmas Morning", cat: "Hosting", done: false },
    { id: "c4", text: "Prep Linden-friendly quiet corner & snacks for Sat morning", cat: "Hosting", done: false },
    { id: "c5", text: "Book RiseNYC timed tickets for Sat Dec 26 (1:00 PM)", cat: "Tickets", done: false },
    { id: "c6", text: "Reserve Szechuan Mountain House (353 W 46th St) for Sat Dec 26 (2:30 PM)", cat: "Dining", done: false },
    { id: "c7", text: "Confirm Bearacles care plan for Sun Dec 27 departure", cat: "Bear", done: false },
    { id: "c8", text: "Confirm Mom's Sunday morning drop-off (9:30 AM at Liz & David's)", cat: "Logistics", done: false }
  ]
};
