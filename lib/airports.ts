export interface RegionAirport {
  code: string
  name: string
  city: string
}

export interface Review {
  id: string
  author: string
  rating: number
  text: string
  date: string
}

export interface OfficialReview {
  reviewer: string
  title: string
  content: string
  rating: number
  date: string
}

export interface AirportBlueprint {
  runways: { id: string; x1: number; y1: number; x2: number; y2: number; label: string }[]
  terminals: { id: string; points: string; label: string }[]
}

export interface AirportData {
  id: string
  code: string
  name: string
  city: string
  country: string
  lat: number
  lon: number
  realLat?: number
  realLon?: number
  blueprint: AirportBlueprint
  regionAirports: RegionAirport[]
  officialReview: OfficialReview
  publicReviews: Review[]
}

export const TOP_AIRPORTS: AirportData[] = [
  {
    id: "gbr",
    code: "LHR",
    name: "London Heathrow Airport",
    city: "London",
    country: "United Kingdom",
    lat: 52.5000,
    lon: -2.0000,
    realLat: 51.4700,
    realLon: -0.4543,
    blueprint: {
      runways: [
        { id: "r1", x1: 15, y1: 50, x2: 185, y2: 50, label: "09L/27R" },
        { id: "r2", x1: 15, y1: 150, x2: 185, y2: 150, label: "09R/27L" },
      ],
      terminals: [
        { id: "t23", points: "90,80 120,80 120,110 90,110", label: "T2 & T3" },
        { id: "t4", points: "120,165 145,165 140,185 115,185", label: "T4" },
        { id: "t5", points: "35,80 65,80 65,120 35,120", label: "T5" },
      ],
    },
    regionAirports: [
      { code: "LGW", name: "London Gatwick Airport", city: "Crawley" },
      { code: "STN", name: "London Stansted Airport", city: "Stansted" },
      { code: "LCY", name: "London City Airport", city: "London" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "The Busiest Dual Runway System on Earth",
      content: "Heathrow is a masterpiece of operational logistics. Squeezing close to 80 million passengers annually through just two runways requires extreme precision. Terminal 5 is an excellent facility with great flow, while Terminals 2 and 3 can feel crowded during peak hours. Shopping options are legendary, and connection to London via the Elizabeth Line is fast and clean.",
      rating: 4.2,
      date: "2026-05-18",
    },
    publicReviews: [
      { id: "p1", author: "Mark T.", rating: 4, text: "The Elizabeth Line has made getting to central London so much better. Security at T5 was quick today.", date: "2026-06-01" },
      { id: "p2", author: "Emily W.", rating: 3, text: "Long walking distances to gates. Make sure to wear comfortable shoes when transiting here.", date: "2026-06-06" },
    ],
  },
  {
    id: "fra",
    code: "CDG",
    name: "Paris Charles de Gaulle Airport",
    city: "Paris",
    country: "France",
    lat: 48.0000,
    lon: 1.5000,
    realLat: 49.0097,
    realLon: 2.5479,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 30, x2: 180, y2: 30, label: "08L/26R" },
        { id: "r2", x1: 20, y1: 50, x2: 180, y2: 50, label: "08R/26L" },
        { id: "r3", x1: 20, y1: 140, x2: 180, y2: 140, label: "09L/27R" },
        { id: "r4", x1: 20, y1: 160, x2: 180, y2: 160, label: "09R/27L" },
      ],
      terminals: [
        { id: "t1", points: "40,95 60,95 60,115 40,115", label: "T1 (Circular)" },
        { id: "t2", points: "80,85 160,85 170,115 90,115", label: "T2 Complexes" },
      ],
    },
    regionAirports: [
      { code: "ORY", name: "Paris Orly Airport", city: "Paris" },
      { code: "NCE", name: "Nice Côte d'Azur Airport", city: "Nice" },
      { code: "LYS", name: "Lyon-Saint Exupéry Airport", city: "Lyon" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Visually Iconic, Logistically Complex",
      content: "Terminal 1's brutalist circular design and floating glass tunnels are an architectural landmark, but CDG is notorious for its confusing layout. Navigating between the sub-terminals of T2 can be a stressful maze for connecting passengers. Gastronomy is superb, and recent renovations have significantly improved signage and baggage handling times.",
      rating: 3.9,
      date: "2026-03-15",
    },
    publicReviews: [
      { id: "p1", author: "Pierre D.", rating: 3, text: "Beautiful terminal designs, but terminal transfers took forever. Make sure you have at least 2 hours for connections.", date: "2026-05-25" },
      { id: "p2", author: "Elena R.", rating: 5, text: "I love the gourmet pastries and coffee shops in Terminal 2F. Feels very Parisian!", date: "2026-06-05" },
    ],
  },
  {
    id: "deu",
    code: "FRA",
    name: "Frankfurt Airport",
    city: "Frankfurt",
    country: "Germany",
    lat: 51.0000,
    lon: 9.5000,
    realLat: 50.0379,
    realLon: 8.5622,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 180, y2: 40, label: "07L/25R" },
        { id: "r2", x1: 20, y1: 80, x2: 180, y2: 80, label: "07C/25C" },
        { id: "r3", x1: 40, y1: 120, x2: 180, y2: 120, label: "18" },
      ],
      terminals: [
        { id: "t1", points: "50,60 110,60 110,90 50,90", label: "T1" },
        { id: "t2", points: "120,60 170,60 170,90 120,90", label: "T2" },
      ],
    },
    regionAirports: [
      { code: "MUC", name: "Munich Airport", city: "Munich" },
      { code: "HAM", name: "Hamburg Airport", city: "Hamburg" },
      { code: "DUS", name: "Düsseldorf Airport", city: "Düsseldorf" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "The Heart of European Logistics",
      content: "Frankfurt is a colossal transit machinery. It functions with ruthless German efficiency, though the sheer scale means transfers often involve long walks through sterile corridors and riding the SkyLine train. The Lufthansa lounges are exceptional, and passport control processes are highly optimized.",
      rating: 4.4,
      date: "2026-05-10",
    },
    publicReviews: [
      { id: "p1", author: "Hans S.", rating: 4, text: "Extremely organized but very business-like. Moving between Terminal 1 and 2 is quick on the shuttle train.", date: "2026-05-30" },
    ],
  },
  {
    id: "usa",
    code: "JFK",
    name: "John F. Kennedy International Airport",
    city: "New York",
    country: "United States",
    lat: 40.6413,
    lon: -73.7781,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 30, x2: 180, y2: 30, label: "13L/31R" },
        { id: "r2", x1: 20, y1: 70, x2: 180, y2: 70, label: "13R/31L" },
        { id: "r3", x1: 40, y1: 110, x2: 140, y2: 190, label: "04L/22R" },
        { id: "r4", x1: 60, y1: 100, x2: 160, y2: 180, label: "04R/22L" },
      ],
      terminals: [
        { id: "t1", points: "80,85 110,85 105,100 85,100", label: "T1" },
        { id: "t4", points: "120,95 160,95 150,115 130,115", label: "T4" },
        { id: "t8", points: "50,110 75,115 70,135 45,130", label: "T8" },
      ],
    },
    regionAirports: [
      { code: "EWR", name: "Newark Liberty International Airport", city: "Newark" },
      { code: "LGA", name: "LaGuardia Airport", city: "New York" },
      { code: "BOS", name: "Boston Logan International Airport", city: "Boston" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Iconic Gateway with Undergoing Reconstruction",
      content: "JFK is an aviation icon currently undergoing a massive multi-billion dollar rebuild. Terminal 4 and the refurbished Terminal 8 are world-class facilities, but transferring landside between terminals is highly disrupted. Operational coordination remains strong, but traffic in the central loop requires patience.",
      rating: 4.1,
      date: "2026-05-22",
    },
    publicReviews: [
      { id: "p1", author: "John D.", rating: 4, text: "T4 is clean and check-in was smooth, but terminal construction makes taxi arrivals confusing.", date: "2026-06-03" },
    ],
  },
  {
    id: "can",
    code: "YYZ",
    name: "Toronto Pearson International Airport",
    city: "Toronto",
    country: "Canada",
    lat: 43.6777,
    lon: -79.6248,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 180, y2: 40, label: "05/23" },
        { id: "r2", x1: 20, y1: 100, x2: 180, y2: 100, label: "06L/24R" },
        { id: "r3", x1: 30, y1: 160, x2: 170, y2: 160, label: "06R/24L" },
      ],
      terminals: [
        { id: "t1", points: "60,70 110,70 100,90 70,90", label: "T1" },
        { id: "t3", points: "120,110 160,110 150,130 130,130", label: "T3" },
      ],
    },
    regionAirports: [
      { code: "YUL", name: "Montréal-Trudeau International Airport", city: "Montréal" },
      { code: "YVR", name: "Vancouver International Airport", city: "Vancouver" },
      { code: "YOW", name: "Ottawa Macdonald-Cartier Airport", city: "Ottawa" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Friendly Service but Winter Testing Grounds",
      content: "Pearson Airport operates in one of the toughest winter climates in the world. De-icing operations here are highly sophisticated. Terminal 1 is spacious, with a spectacular light-filled design, though security check-in during morning waves can be bottlenecked.",
      rating: 4.0,
      date: "2026-02-14",
    },
    publicReviews: [
      { id: "p1", author: "Sarah L.", rating: 4, text: "Clean and spacious terminal. The UP Express train to downtown Toronto is very convenient.", date: "2026-06-08" },
    ],
  },
  {
    id: "mex",
    code: "MEX",
    name: "Mexico City International Airport",
    city: "Mexico City",
    country: "Mexico",
    lat: 19.4363,
    lon: -99.0721,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 50, x2: 180, y2: 50, label: "05L/23R" },
        { id: "r2", x1: 20, y1: 130, x2: 180, y2: 130, label: "05R/23L" },
      ],
      terminals: [
        { id: "t1", points: "50,70 100,70 95,95 55,95", label: "Terminal 1" },
        { id: "t2", points: "110,80 150,80 145,105 115,105", label: "Terminal 2" },
      ],
    },
    regionAirports: [
      { code: "CUN", name: "Cancún International Airport", city: "Cancún" },
      { code: "GDL", name: "Guadalajara International Airport", city: "Guadalajara" },
      { code: "MTY", name: "Monterrey International Airport", city: "Monterrey" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "High Altitude, High Intensity Operations",
      content: "Operating into MEX requires special performance checks due to the high elevation (7,316 ft) and warm temperatures. The airport is heavily congested, but Terminal 2 is relatively modern. Security screening is swift, and connection to the city center via metro is easy, though airport taxi lines can be long.",
      rating: 3.8,
      date: "2026-04-18",
    },
    publicReviews: [
      { id: "p1", author: "Carlos M.", rating: 4, text: "Very close to the city center. Decent food options, but the terminal is showing its age.", date: "2026-05-29" },
    ],
  },
  {
    id: "bra",
    code: "GRU",
    name: "São Paulo/Guarulhos International Airport",
    city: "São Paulo",
    country: "Brazil",
    lat: -23.4356,
    lon: -46.4731,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 50, x2: 180, y2: 50, label: "09R/27L" },
        { id: "r2", x1: 20, y1: 150, x2: 180, y2: 150, label: "09L/27R" },
      ],
      terminals: [
        { id: "t2", points: "50,80 100,80 95,110 55,110", label: "T2" },
        { id: "t3", points: "110,85 165,85 155,115 120,115", label: "T3 (Intl)" },
      ],
    },
    regionAirports: [
      { code: "GIG", name: "Rio de Janeiro/Galeão Airport", city: "Rio de Janeiro" },
      { code: "CGH", name: "Congonhas Airport", city: "São Paulo" },
      { code: "CNF", name: "Belo Horizonte International Airport", city: "Belo Horizonte" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "South America's Busiest Gateway",
      content: "Guarulhos is a massive hub. Terminal 3 is a highly polished modern international facility with excellent lounges and a logical layout. Transfers to Terminal 2 are relatively seamless. Baggage handling times have improved significantly over the years.",
      rating: 4.1,
      date: "2026-05-01",
    },
    publicReviews: [
      { id: "p1", author: "Thiago F.", rating: 4, text: "T3 is beautiful and very modern. Getting an Uber is simple in the designated pickup zone.", date: "2026-06-04" },
    ],
  },
  {
    id: "arg",
    code: "EZE",
    name: "Ministro Pistarini International Airport",
    city: "Buenos Aires",
    country: "Argentina",
    lat: -34.8222,
    lon: -58.5358,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 170, y2: 130, label: "11/29" },
        { id: "r2", x1: 40, y1: 160, x2: 180, y2: 110, label: "17/35" },
      ],
      terminals: [
        { id: "ta", points: "70,80 110,80 105,105 75,105", label: "Terminal A" },
        { id: "tc", points: "115,90 145,90 140,115 120,115", label: "Terminal C" },
      ],
    },
    regionAirports: [
      { code: "AEP", name: "Aeroparque Jorge Newbery", city: "Buenos Aires" },
      { code: "COR", name: "Ingeniero Aeronáutico Ambrosio Taravella Airport", city: "Córdoba" },
      { code: "MDZ", name: "Governor Francisco Gabrielli International Airport", city: "Mendoza" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Beautiful Architecture with Scenic Approaches",
      content: "Ezeiza is located 20 miles outside Buenos Aires, offering clean terminal spaces. The new departures terminal features a spectacular giant glass framework resembling a Zeppelin. Operations are efficient and customs processing is friendly.",
      rating: 4.0,
      date: "2026-04-20",
    },
    publicReviews: [
      { id: "p1", author: "Mateo R.", rating: 5, text: "The new departures hall is gorgeous. Quick security and friendly airport staff.", date: "2026-05-15" },
    ],
  },
  {
    id: "col",
    code: "BOG",
    name: "El Dorado International Airport",
    city: "Bogotá",
    country: "Colombia",
    lat: 4.7016,
    lon: -74.1469,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 50, x2: 180, y2: 50, label: "13L/31R" },
        { id: "r2", x1: 20, y1: 150, x2: 180, y2: 150, label: "13R/31L" },
      ],
      terminals: [
        { id: "t1", points: "60,80 140,80 135,115 65,115", label: "Terminal 1" },
        { id: "t2", points: "40,80 55,85 55,105 40,100", label: "T2 (Puente Aéreo)" },
      ],
    },
    regionAirports: [
      { code: "MDE", name: "José María Córdova International Airport", city: "Medellín" },
      { code: "CLO", name: "Alfonso Bonilla Aragón International Airport", city: "Cali" },
      { code: "CTG", name: "Rafael Núñez International Airport", city: "Cartagena" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "High Altitude Andean Hub",
      content: "El Dorado sits at 8,360 ft, demanding strict takeoff weight computations. The main terminal building is incredibly modern, spacious, and features logical signage. Baggage operations are remarkably fast for a major Latin American hub.",
      rating: 4.3,
      date: "2026-04-12",
    },
    publicReviews: [
      { id: "p1", author: "Diana P.", rating: 5, text: "Excellent duty free, fast immigration, and very clean layout.", date: "2026-06-02" },
    ],
  },
  {
    id: "esp",
    code: "MAD",
    name: "Adolfo Suárez Madrid–Barajas Airport",
    city: "Madrid",
    country: "Spain",
    lat: 40.4839,
    lon: -3.5679,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 30, x2: 180, y2: 30, label: "14L/32R" },
        { id: "r2", x1: 20, y1: 50, x2: 180, y2: 50, label: "14R/32L" },
        { id: "r3", x1: 20, y1: 140, x2: 180, y2: 140, label: "18L/36R" },
        { id: "r4", x1: 20, y1: 160, x2: 180, y2: 160, label: "18R/36L" },
      ],
      terminals: [
        { id: "t4", points: "50,80 150,80 140,110 60,110", label: "Terminal 4" },
        { id: "t123", points: "40,130 90,130 85,155 45,155", label: "T1, T2 & T3" },
      ],
    },
    regionAirports: [
      { code: "BCN", name: "Josep Tarradellas Barcelona-El Prat Airport", city: "Barcelona" },
      { code: "AGP", name: "Málaga Airport", city: "Málaga" },
      { code: "ALC", name: "Alicante–Elche Miguel Hernández Airport", city: "Alicante" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "An Architectural Gem with Massive Distances",
      content: "Terminal 4 designed by Richard Rogers is one of the most beautiful airport buildings ever built, featuring a bamboo ceiling and giant colored structural columns. However, the physical scale is immense—transits between T4 and T4S require a driverless train and substantial walking. Logistics are highly functional.",
      rating: 4.5,
      date: "2026-03-22",
    },
    publicReviews: [
      { id: "p1", author: "Alejandro G.", rating: 5, text: "The wooden ceiling of T4 is stunning! Very airy and bright design.", date: "2026-06-07" },
    ],
  },
  {
    id: "ita",
    code: "FCO",
    name: "Leonardo da Vinci–Fiumicino Airport",
    city: "Rome",
    country: "Italy",
    lat: 41.7999,
    lon: 12.2462,
    blueprint: {
      runways: [
        { id: "r1", x1: 40, y1: 20, x2: 40, y2: 180, label: "16L/34R" },
        { id: "r2", x1: 80, y1: 20, x2: 80, y2: 180, label: "16R/34L" },
        { id: "r3", x1: 20, y1: 150, x2: 180, y2: 120, label: "25" },
      ],
      terminals: [
        { id: "t1", points: "95,70 135,70 125,100 105,100", label: "Terminal 1" },
        { id: "t3", points: "140,80 175,80 170,110 145,110", label: "Terminal 3" },
      ],
    },
    regionAirports: [
      { code: "MXP", name: "Milan Malpensa Airport", city: "Milan" },
      { code: "LIN", name: "Linate Airport", city: "Milan" },
      { code: "VCE", name: "Venice Marco Polo Airport", city: "Venice" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Award-Winning Italian Gateway",
      content: "Rome Fiumicino has undergone a massive quality upgrade. The new Terminal 1 shopping plaza is incredibly premium. Security check-in utilizes advanced 3D scanners, eliminating the need to take out liquids, which speeds up lines significantly. Staff are efficient and helpful.",
      rating: 4.6,
      date: "2026-04-14",
    },
    publicReviews: [
      { id: "p1", author: "Giulia M.", rating: 5, text: "Fiumicino has become so efficient lately. Security was a breeze and the shopping is world class.", date: "2026-06-01" },
    ],
  },
  {
    id: "nld",
    code: "AMS",
    name: "Amsterdam Airport Schiphol",
    city: "Amsterdam",
    country: "Netherlands",
    lat: 52.3105,
    lon: 4.7683,
    blueprint: {
      runways: [
        { id: "r1", x1: 15, y1: 25, x2: 185, y2: 25, label: "18R/36L" },
        { id: "r2", x1: 15, y1: 65, x2: 185, y2: 65, label: "18C/36C" },
        { id: "r3", x1: 15, y1: 105, x2: 185, y2: 105, label: "18L/36R" },
        { id: "r4", x1: 30, y1: 145, x2: 170, y2: 175, label: "09/27" },
      ],
      terminals: [
        { id: "schiphol_plaza", points: "85,80 115,80 115,120 85,120", label: "Schiphol Plaza" },
      ],
    },
    regionAirports: [
      { code: "RTM", name: "Rotterdam The Hague Airport", city: "Rotterdam" },
      { code: "EIN", name: "Eindhoven Airport", city: "Eindhoven" },
      { code: "BRU", name: "Brussels Airport", city: "Brussels" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Single Terminal Concept at Sea Level",
      content: "Schiphol is built at 11 feet below sea level. Its single-terminal design is logistically elegant, allowing passengers to transfer without switching buildings, though the walking distances can get very long. Operation of the Polderbaan runway (which is far from the terminal) adds significant taxi times.",
      rating: 4.3,
      date: "2026-05-11",
    },
    publicReviews: [
      { id: "p1", author: "Jan V.", rating: 4, text: "Excellent train station right underneath the terminal. Taxiing from the Polderbaan took 20 minutes though.", date: "2026-06-03" },
    ],
  },
  {
    id: "che",
    code: "ZRH",
    name: "Zurich Airport",
    city: "Zurich",
    country: "Switzerland",
    lat: 47.4582,
    lon: 8.5480,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 160, y2: 180, label: "14/32" },
        { id: "r2", x1: 30, y1: 70, x2: 180, y2: 70, label: "10/28" },
        { id: "r3", x1: 50, y1: 20, x2: 50, y2: 170, label: "16/34" },
      ],
      terminals: [
        { id: "ta", points: "70,80 110,80 100,105 80,105", label: "Airside A" },
        { id: "te", points: "120,110 160,110 150,135 130,135", label: "Dock E" },
      ],
    },
    regionAirports: [
      { code: "GVA", name: "Geneva Airport", city: "Geneva" },
      { code: "BSL", name: "EuroAirport Basel Mulhouse Freiburg", city: "Basel" },
      { code: "MUC", name: "Munich Airport", city: "Munich" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Swiss Precision at its Peak",
      content: "Zurich is an incredibly clean and peaceful transit hub. The Skymetro connecting Dock E features realistic Swiss alpine sound effects (cowbells and yodeling), which is a nice touch. Operations are extremely precise, and the airport's public viewing deck is a paradise for aviation spotters.",
      rating: 4.7,
      date: "2026-03-30",
    },
    publicReviews: [
      { id: "p1", author: "Beat E.", rating: 5, text: "Flawless, quiet, and spotless. The Skymetro is fun and boarding is exceptionally organized.", date: "2026-06-08" },
    ],
  },
  {
    id: "grc",
    code: "ATH",
    name: "Athens International Airport",
    city: "Athens",
    country: "Greece",
    lat: 37.9372,
    lon: 23.9445,
    blueprint: {
      runways: [
        { id: "r1", x1: 30, y1: 20, x2: 30, y2: 180, label: "03L/21R" },
        { id: "r2", x1: 170, y1: 20, x2: 170, y2: 180, label: "03R/21L" },
      ],
      terminals: [
        { id: "main", points: "75,80 125,80 125,120 75,120", label: "Main Terminal" },
      ],
    },
    regionAirports: [
      { code: "SKG", name: "Thessaloniki Airport", city: "Thessaloniki" },
      { code: "HER", name: "Heraklion International Airport", city: "Crete" },
      { code: "RHO", name: "Rhodes International Airport", city: "Rhodes" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Modern Gateway to the Aegean",
      content: "Athens International is a modern, clean, and easily navigable airport. Built for the 2004 Olympics, the layout features a simple single-terminal and satellite design. Metro connections to downtown Athens are highly efficient, though food options are basic.",
      rating: 4.1,
      date: "2026-05-02",
    },
    publicReviews: [
      { id: "p1", author: "Nikolaos P.", rating: 4, text: "Very easy to navigate. The metro takes you directly to Syntagma Square in 40 minutes.", date: "2026-06-04" },
    ],
  },
  {
    id: "tur",
    code: "IST",
    name: "Istanbul Airport",
    city: "Istanbul",
    country: "Turkey",
    lat: 41.2754,
    lon: 28.7519,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 30, x2: 180, y2: 30, label: "16/34" },
        { id: "r2", x1: 40, y1: 60, x2: 180, y2: 60, label: "17L/35R" },
        { id: "r3", x1: 40, y1: 80, x2: 180, y2: 80, label: "17R/35L" },
        { id: "r4", x1: 20, y1: 150, x2: 180, y2: 150, label: "18/36" },
      ],
      terminals: [
        { id: "main_t", points: "60,95 140,95 120,130 80,130", label: "Main Terminal" },
      ],
    },
    regionAirports: [
      { code: "SAW", name: "Sabiha Gökçen International Airport", city: "Istanbul" },
      { code: "ESB", name: "Esenboğa International Airport", city: "Ankara" },
      { code: "ADB", name: "Adnan Menderes Airport", city: "Izmir" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Colossal Crossroad of East and West",
      content: "The new Istanbul Airport is an absolute behemoth. The architecture is spectacular, featuring a vaulted ceiling and a tulip-inspired control tower. Turkish Airlines' lounges here are legendary. The main criticism is scale—it is so massive that taxi times can take up to 25 minutes after landing, and walking from security to the furthest gate can easily be a 20-minute hike. Excellent services, but bring your walking shoes.",
      rating: 4.4,
      date: "2026-05-31",
    },
    publicReviews: [
      { id: "p1", author: "Amir K.", rating: 5, text: "The Turkish Airlines business lounge is basically a luxury village. Incredible food stations and design.", date: "2026-06-03" },
    ],
  },
  {
    id: "rus",
    code: "SVO",
    name: "Sheremetyevo Alexander S. Pushkin International Airport",
    city: "Moscow",
    country: "Russia",
    lat: 55.9726,
    lon: 37.4146,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 50, x2: 180, y2: 50, label: "06R/24L" },
        { id: "r2", x1: 20, y1: 100, x2: 180, y2: 100, label: "06C/24C" },
        { id: "r3", x1: 20, y1: 150, x2: 180, y2: 150, label: "06L/24R" },
      ],
      terminals: [
        { id: "td", points: "50,70 80,70 75,95 55,95", label: "Terminal D" },
        { id: "te", points: "90,70 120,70 115,95 95,95", label: "Terminal E" },
        { id: "tf", points: "130,70 160,70 155,95 135,95", label: "Terminal F" },
      ],
    },
    regionAirports: [
      { code: "DME", name: "Domodedovo International Airport", city: "Moscow" },
      { code: "VKO", name: "Vnukovo International Airport", city: "Moscow" },
      { code: "LED", name: "Pulkovo Airport", city: "St. Petersburg" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Extensive Northern Hub",
      content: "Sheremetyevo consists of two massive terminal complexes connected by an underground automated train. Terminal D is very modern, featuring a giant dome design. Runway operations are highly stable even during heavy snowfall.",
      rating: 4.1,
      date: "2026-01-15",
    },
    publicReviews: [
      { id: "p1", author: "Dmitry K.", rating: 4, text: "Terminal C and B are very new, bright, and clean. Fast boarding.", date: "2026-05-12" },
    ],
  },
  {
    id: "jpn",
    code: "HND",
    name: "Tokyo Haneda Airport",
    city: "Tokyo",
    country: "Japan",
    lat: 35.5494,
    lon: 139.7798,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 150, y2: 110, label: "16L/34R" },
        { id: "r2", x1: 40, y1: 20, x2: 170, y2: 90, label: "16R/34L" },
        { id: "r3", x1: 20, y1: 150, x2: 180, y2: 120, label: "04/22" },
      ],
      terminals: [
        { id: "t1", points: "80,70 110,80 100,95 70,85", label: "T1" },
        { id: "t2", points: "120,90 150,100 140,115 110,105", label: "T2" },
        { id: "t3", points: "40,110 65,115 55,130 30,125", label: "T3 (Intl)" },
      ],
    },
    regionAirports: [
      { code: "NRT", name: "Tokyo Narita Airport", city: "Narita" },
      { code: "KIX", name: "Kansai International Airport", city: "Osaka" },
      { code: "NGO", name: "Chubu Centrair Airport", city: "Nagoya" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Flawless Cleanliness & Unbeatable City Connection",
      content: "Haneda ranks as the cleanest airport in the world year after year. The staff are meticulously polite. The biggest draw is proximity—being just 20 minutes from Central Tokyo via the Monorail or Keikyu Line is a major advantage over Narita. The Edo Ko-ji shopping street in Terminal 3 offers a stunning historical aesthetic with exceptional food.",
      rating: 4.8,
      date: "2026-05-02",
    },
    publicReviews: [
      { id: "p1", author: "Yuki T.", rating: 5, text: "It is so easy to navigate. You get off the plane, pass through customs, and you are on the train to Shibuya in minutes.", date: "2026-06-03" },
    ],
  },
  {
    id: "chn",
    code: "PEK",
    name: "Beijing Capital International Airport",
    city: "Beijing",
    country: "China",
    lat: 40.0799,
    lon: 116.5946,
    blueprint: {
      runways: [
        { id: "r1", x1: 30, y1: 20, x2: 30, y2: 180, label: "18L/36R" },
        { id: "r2", x1: 80, y1: 20, x2: 80, y2: 180, label: "18R/36L" },
        { id: "r3", x1: 170, y1: 30, x2: 170, y2: 170, label: "01/19" },
      ],
      terminals: [
        { id: "t3", points: "100,50 140,50 130,150 90,150", label: "T3 (Dragon)" },
      ],
    },
    regionAirports: [
      { code: "PKX", name: "Beijing Daxing International Airport", city: "Beijing" },
      { code: "PVG", name: "Shanghai Pudong International Airport", city: "Shanghai" },
      { code: "CAN", name: "Guangzhou Baiyun International Airport", city: "Guangzhou" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Colossal Scale with Dragon-Inspired Design",
      content: "Terminal 3 at PEK, designed by Norman Foster, is a massive building styled like a dragon. Operationally it is very structured, with separate terminals for domestic and international flights. Connecting between Terminal 2 and 3 requires a shuttle bus and significant time buffer.",
      rating: 4.2,
      date: "2026-05-08",
    },
    publicReviews: [
      { id: "p1", author: "Wei L.", rating: 4, text: "T3 is impressive and very large, but walking to the gate takes a lot of time.", date: "2026-05-20" },
    ],
  },
  {
    id: "ind",
    code: "DEL",
    name: "Indira Gandhi International Airport",
    city: "Delhi",
    country: "India",
    lat: 28.5562,
    lon: 77.1000,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 180, y2: 40, label: "10/28" },
        { id: "r2", x1: 20, y1: 90, x2: 180, y2: 90, label: "11/29" },
        { id: "r3", x1: 30, y1: 140, x2: 170, y2: 140, label: "09/27" },
      ],
      terminals: [
        { id: "t3", points: "60,70 140,70 135,115 65,115", label: "Terminal 3" },
      ],
    },
    regionAirports: [
      { code: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport", city: "Mumbai" },
      { code: "BLR", name: "Kempegowda International Airport", city: "Bengaluru" },
      { code: "MAA", name: "Chennai International Airport", city: "Chennai" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Massive, Modern Gateway to South Asia",
      content: "Terminal 3 is a highly modern, vast, and well-organized facility featuring iconic mudras (hand gestures) sculptures on the custom arrivals wall. Customs checks are organized, and lounges are very premium.",
      rating: 4.4,
      date: "2026-04-10",
    },
    publicReviews: [
      { id: "p1", author: "Rohan D.", rating: 5, text: "T3 is beautiful and clean. The mudras wall is iconic!", date: "2026-06-02" },
    ],
  },
  {
    id: "kor",
    code: "ICN",
    name: "Incheon International Airport",
    city: "Seoul",
    country: "South Korea",
    lat: 37.4602,
    lon: 126.4407,
    blueprint: {
      runways: [
        { id: "r1", x1: 30, y1: 20, x2: 30, y2: 180, label: "15L/33R" },
        { id: "r2", x1: 50, y1: 20, x2: 50, y2: 180, label: "15R/33L" },
        { id: "r3", x1: 170, y1: 30, x2: 170, y2: 170, label: "16L/34R" },
      ],
      terminals: [
        { id: "t1", points: "70,120 130,120 110,150 90,150", label: "Terminal 1" },
        { id: "t2", points: "70,40 130,40 110,70 90,70", label: "Terminal 2" },
      ],
    },
    regionAirports: [
      { code: "GMP", name: "Gimpo International Airport", city: "Seoul" },
      { code: "CJU", name: "Jeju International Airport", city: "Jeju" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "An Efficiency Powerhouse with Cultural Flare",
      content: "Incheon represents Korean technological efficiency at its peak. The immigration processing is incredibly fast. The airport highlights Korean culture beautifully with museum exhibits, traditional crafts workshops, and classical music performances directly inside departure wings.",
      rating: 4.7,
      date: "2026-05-20",
    },
    publicReviews: [
      { id: "p1", author: "Hee-young P.", rating: 5, text: "T2 is gorgeous and very spacious. Automated check-in and bag drop worked like a charm.", date: "2026-05-30" },
    ],
  },
  {
    id: "sgp",
    code: "SIN",
    name: "Singapore Changi Airport",
    city: "Singapore",
    country: "Singapore",
    lat: 1.3502,
    lon: 103.9945,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 180, y2: 40, label: "02L/20R" },
        { id: "r2", x1: 20, y1: 100, x2: 180, y2: 100, label: "02C/20C" },
      ],
      terminals: [
        { id: "t1", points: "70,60 110,60 100,80 80,80", label: "T1" },
        { id: "t2", points: "120,70 150,70 145,90 125,90", label: "T2" },
        { id: "jewel", points: "95,75 105,75 105,85 95,85", label: "Jewel" },
      ],
    },
    regionAirports: [
      { code: "XSP", name: "Seletar Airport", city: "Singapore" },
      { code: "KUL", name: "Kuala Lumpur International Airport", city: "Kuala Lumpur" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "The Undisputed King of Aviation Hubs",
      content: "Changi is less of an airport and more of a luxury eco-metropolis. The integration of nature, specifically the Jewel's Rain Vortex, combined with flawless baggage logistics and swift security, makes it the gold standard.",
      rating: 5,
      date: "2026-05-12",
    },
    publicReviews: [
      { id: "p1", author: "Sarah J.", rating: 5, text: "I intentionally booked a 7-hour layover here just to visit the butterfly garden. Outstanding!", date: "2026-06-02" },
    ],
  },
  {
    id: "tha",
    code: "BKK",
    name: "Suvarnabhumi Airport",
    city: "Bangkok",
    country: "Thailand",
    lat: 13.6900,
    lon: 100.7501,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 50, x2: 180, y2: 50, label: "01L/19R" },
        { id: "r2", x1: 20, y1: 150, x2: 180, y2: 150, label: "01R/19L" },
      ],
      terminals: [
        { id: "main", points: "50,70 150,70 145,115 55,115", label: "Main Terminal" },
      ],
    },
    regionAirports: [
      { code: "DMK", name: "Don Mueang International Airport", city: "Bangkok" },
      { code: "HKT", name: "Phuket International Airport", city: "Phuket" },
      { code: "CNX", name: "Chiang Mai International Airport", city: "Chiang Mai" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Vast and Visually Spectacular Terminal",
      content: "Suvarnabhumi features one of the largest single-building passenger terminals in the world. The steel and glass superstructure is spectacular, with beautiful open interior spaces. Moving through immigration can be slow during rush hours, but layout navigation is very straightforward.",
      rating: 4.2,
      date: "2026-03-28",
    },
    publicReviews: [
      { id: "p1", author: "Somchai K.", rating: 4, text: "Beautiful, clean airport. The food court on the first floor is cheap and has great local Thai dishes.", date: "2026-05-18" },
    ],
  },
  {
    id: "idn",
    code: "CGK",
    name: "Soekarno-Hatta International Airport",
    city: "Jakarta",
    country: "Indonesia",
    lat: -6.1256,
    lon: 106.6559,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 180, y2: 40, label: "07L/25R" },
        { id: "r2", x1: 20, y1: 100, x2: 180, y2: 100, label: "07C/25C" },
        { id: "r3", x1: 20, y1: 160, x2: 180, y2: 160, label: "07R/25L" },
      ],
      terminals: [
        { id: "t3", points: "50,70 150,70 145,95 55,95", label: "Terminal 3 (Intl)" },
        { id: "t12", points: "40,110 80,120 75,145 35,135", label: "T1 & T2 (Local)" },
      ],
    },
    regionAirports: [
      { code: "DPS", name: "I Gusti Ngurah Rai International Airport", city: "Bali" },
      { code: "SUB", name: "Juanda International Airport", city: "Surabaya" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Extensive Hub with Traditional and Modern Layouts",
      content: "Guarding the entrance to the Indonesian archipelago, CGK's Terminal 3 is a massive modern facility, whereas Terminals 1 and 2 feature beautiful local Javanese architectural styles with open gardens. SkyTrain connection between terminals works well.",
      rating: 4.0,
      date: "2026-05-09",
    },
    publicReviews: [
      { id: "p1", author: "Budi W.", rating: 4, text: "Terminal 3 is huge and modern, though the walking distance is very far.", date: "2026-06-05" },
    ],
  },
  {
    id: "phl",
    code: "MNL",
    name: "Ninoy Aquino International Airport",
    city: "Manila",
    country: "Philippines",
    lat: 14.5086,
    lon: 121.0194,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 160, y2: 150, label: "06/24" },
        { id: "r2", x1: 40, y1: 160, x2: 180, y2: 120, label: "13/31" },
      ],
      terminals: [
        { id: "t3", points: "70,80 130,80 120,110 80,110", label: "Terminal 3" },
        { id: "t1", points: "40,120 70,125 65,145 35,140", label: "Terminal 1" },
      ],
    },
    regionAirports: [
      { code: "CRK", name: "Clark International Airport", city: "Pampanga" },
      { code: "CEB", name: "Mactan–Cebu International Airport", city: "Cebu" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Vibrant Hub Undergoing Major Upgrades",
      content: "Manila's NAIA operates under heavy capacity load. Terminal 3 is the most modern and comfortable terminal. Navigating transfers between Terminals 1, 2, and 3 requires taking landside transport, so planning sufficient transfer buffers is crucial. The staff are exceptionally warm and welcoming.",
      rating: 3.7,
      date: "2026-05-05",
    },
    publicReviews: [
      { id: "p1", author: "Maria C.", rating: 4, text: "Staff are so friendly! T3 has a lot of good restaurants and shops.", date: "2026-06-09" },
    ],
  },
  {
    id: "vnm",
    code: "HAN",
    name: "Noi Bai International Airport",
    city: "Hanoi",
    country: "Vietnam",
    lat: 21.2212,
    lon: 105.8072,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 50, x2: 180, y2: 50, label: "11L/29R" },
        { id: "r2", x1: 20, y1: 150, x2: 180, y2: 150, label: "11R/29L" },
      ],
      terminals: [
        { id: "t2", points: "60,80 140,80 130,115 70,115", label: "Terminal 2 (Intl)" },
        { id: "t1", points: "40,125 55,130 50,150 35,145", label: "T1 (Local)" },
      ],
    },
    regionAirports: [
      { code: "SGN", name: "Tan Son Nhat International Airport", city: "Ho Chi Minh City" },
      { code: "DAD", name: "Da Nang International Airport", city: "Da Nang" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Clean and Efficient International Gateway",
      content: "Noi Bai's Terminal 2 is a beautiful Japanese-built facility with a sleek, vaulted roof. Check-in operations are efficient, and queues at passport control move steadily. Fast transport links make it a solid regional airport.",
      rating: 4.2,
      date: "2026-04-05",
    },
    publicReviews: [
      { id: "p1", author: "Nguyen T.", rating: 5, text: "Very clean terminal, quick check-in. The airport bus to central Hanoi is cheap and fast.", date: "2026-05-28" },
    ],
  },
  {
    id: "aus",
    code: "SYD",
    name: "Sydney Kingsford Smith Airport",
    city: "Sydney",
    country: "Australia",
    lat: -33.9461,
    lon: 151.1772,
    blueprint: {
      runways: [
        { id: "r1", x1: 25, y1: 20, x2: 25, y2: 180, label: "16R/34L" },
        { id: "r2", x1: 85, y1: 40, x2: 85, y2: 180, label: "16L/34R" },
        { id: "r3", x1: 20, y1: 100, x2: 180, y2: 100, label: "07/25" },
      ],
      terminals: [
        { id: "t1", points: "35,70 65,70 60,95 40,95", label: "T1 (Intl)" },
        { id: "t23", points: "100,75 140,75 135,100 105,100", label: "T2 & T3 (Dom)" },
      ],
    },
    regionAirports: [
      { code: "MEL", name: "Melbourne Airport", city: "Melbourne" },
      { code: "BNE", name: "Brisbane Airport", city: "Brisbane" },
      { code: "PER", name: "Perth Airport", city: "Perth" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Scenic Harbor Approach with Strict Curfews",
      content: "Sydney features spectacular visual approaches over the harbor. The airport has a strict 11 PM noise curfew, requiring tight scheduling. Terminal 1 (International) is a highly polished, clean building, though the transfers to Terminal 2/3 (Domestic) require a train or bus ride.",
      rating: 4.3,
      date: "2026-05-14",
    },
    publicReviews: [
      { id: "p1", author: "Lachlan M.", rating: 4, text: "T1 has excellent shopping. Catching the airport train to Circular Quay takes under 15 minutes.", date: "2026-06-01" },
    ],
  },
  {
    id: "nzl",
    code: "AKL",
    name: "Auckland Airport",
    city: "Auckland",
    country: "New Zealand",
    lat: -37.0082,
    lon: 174.7850,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 100, x2: 180, y2: 100, label: "05R/23L" },
      ],
      terminals: [
        { id: "int", points: "55,75 95,75 90,95 60,95", label: "International" },
        { id: "dom", points: "115,80 145,80 140,95 120,95", label: "Domestic" },
      ],
    },
    regionAirports: [
      { code: "WLG", name: "Wellington International Airport", city: "Wellington" },
      { code: "CHC", name: "Christchurch International Airport", city: "Christchurch" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Pacific Gateway with Warm Kiwi Welcome",
      content: "Auckland Airport features a unique Maori gate carving in the arrivals terminal. It's a clean, single-runway operation that handles long-haul aircraft efficiently. Walking between the International and Domestic terminals is marked by a green path outdoors (about a 10-minute walk).",
      rating: 4.2,
      date: "2026-04-18",
    },
    publicReviews: [
      { id: "p1", author: "Liam H.", rating: 4, text: "Immense culture showing right at the arrivals. Friendly staff and fast customs checks.", date: "2026-06-07" },
    ],
  },
  {
    id: "are",
    code: "DXB",
    name: "Dubai International Airport",
    city: "Dubai",
    country: "United Arab Emirates",
    lat: 25.2532,
    lon: 55.3640,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 45, x2: 180, y2: 45, label: "12L/30R" },
        { id: "r2", x1: 20, y1: 155, x2: 180, y2: 155, label: "12R/30L" },
      ],
      terminals: [
        { id: "t1", points: "40,80 70,80 70,120 40,120", label: "T1" },
        { id: "t3", points: "90,80 180,80 180,120 90,120", label: "T3 (Emirates)" },
      ],
    },
    regionAirports: [
      { code: "DWC", name: "Al Maktoum International Airport", city: "Jebel Ali" },
      { code: "AUH", name: "Zayed International Airport", city: "Abu Dhabi" },
      { code: "SHJ", name: "Sharjah International Airport", city: "Sharjah" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "The Epicenter of Long-Haul Transit",
      content: "Terminal 3 is one of the largest buildings in the world. DXB is a bustling 24/7 hive with major arrivals waves in the middle of the night. Despite the colossal volume of transfer passengers, bag transfers are remarkably stable. Lounges are highly luxurious.",
      rating: 4.5,
      date: "2026-05-15",
    },
    publicReviews: [
      { id: "p1", author: "John P.", rating: 4, text: "Massive scale, very impressive. But transiting from A gates to C gates took almost 30 minutes on foot.", date: "2026-05-28" },
    ],
  },
  {
    id: "qat",
    code: "DOH",
    name: "Hamad International Airport",
    city: "Doha",
    country: "Qatar",
    lat: 25.2731,
    lon: 51.6081,
    blueprint: {
      runways: [
        { id: "r1", x1: 40, y1: 20, x2: 40, y2: 180, label: "16L/34R" },
        { id: "r2", x1: 160, y1: 20, x2: 160, y2: 180, label: "16R/34L" },
      ],
      terminals: [
        { id: "t1", points: "80,80 120,80 120,120 80,120", label: "Terminal 1" },
      ],
    },
    regionAirports: [
      { code: "DOH2", name: "Doha Old Airport", city: "Doha" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Five-Star Luxury in the Desert",
      content: "Hamad International features some of the most opulent departures lounges in the world. The Orchard indoor tropical garden is a stunning addition. Security lines move at a brisk pace, and transit services are impeccable.",
      rating: 5.0,
      date: "2026-04-29",
    },
    publicReviews: [
      { id: "p1", author: "Alex M.", rating: 5, text: "The Al Mourjan lounge is the best business class lounge I've ever experienced. Excellent food.", date: "2026-05-18" },
    ],
  },
  {
    id: "sau",
    code: "RUH",
    name: "King Khalid International Airport",
    city: "Riyadh",
    country: "Saudi Arabia",
    lat: 24.9576,
    lon: 46.6988,
    blueprint: {
      runways: [
        { id: "r1", x1: 40, y1: 20, x2: 40, y2: 180, label: "15L/33R" },
        { id: "r2", x1: 160, y1: 20, x2: 160, y2: 180, label: "15R/33L" },
      ],
      terminals: [
        { id: "t1", points: "80,60 120,60 110,85 90,85", label: "T1 (Intl)" },
        { id: "t5", points: "80,115 120,115 110,140 90,140", label: "T5 (Dom)" },
      ],
    },
    regionAirports: [
      { code: "JED", name: "King Abdulaziz International Airport", city: "Jeddah" },
      { code: "DMM", name: "King Fahd International Airport", city: "Dammam" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Modern Terminal 5 with High Operational Standards",
      content: "King Khalid Airport Terminal 5 is a sleek, modern facility that operates with high efficiency. The iconic triangular roof architecture of the older terminals remains a landmark. Border control operations have become significantly faster in recent years.",
      rating: 4.1,
      date: "2026-03-18",
    },
    publicReviews: [
      { id: "p1", author: "Fahad A.", rating: 4, text: "T5 is very nice and check-in was rapid. The airport connection via taxi is straightforward.", date: "2026-05-22" },
    ],
  },
  {
    id: "egy",
    code: "CAI",
    name: "Cairo International Airport",
    city: "Cairo",
    country: "Egypt",
    lat: 30.1219,
    lon: 31.3997,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 40, x2: 180, y2: 40, label: "05R/23L" },
        { id: "r2", x1: 20, y1: 100, x2: 180, y2: 100, label: "05C/23C" },
        { id: "r3", x1: 20, y1: 160, x2: 180, y2: 160, label: "05L/23R" },
      ],
      terminals: [
        { id: "t3", points: "60,75 140,75 130,105 70,105", label: "Terminal 3" },
        { id: "t2", points: "60,115 140,115 130,145 70,145", label: "Terminal 2" },
      ],
    },
    regionAirports: [
      { code: "HRG", name: "Hurghada International Airport", city: "Hurghada" },
      { code: "SSH", name: "Sharm El Sheikh Airport", city: "Sharm El Sheikh" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "The Busiest Hub in North Africa",
      content: "Cairo's Terminal 3 is a solid modern facility used by EgyptAir and Star Alliance partners. Navigating security involves multiple checkpoints, which increases transit times, but the operational runway management is highly professional.",
      rating: 3.9,
      date: "2026-04-05",
    },
    publicReviews: [
      { id: "p1", author: "Youssef H.", rating: 4, text: "Terminal 3 is spacious, with good duty free stores. Border control was fast today.", date: "2026-06-03" },
    ],
  },
  {
    id: "zaf",
    code: "JNB",
    name: "O. R. Tambo International Airport",
    city: "Johannesburg",
    country: "South Africa",
    lat: -26.1367,
    lon: 28.2411,
    blueprint: {
      runways: [
        { id: "r1", x1: 40, y1: 20, x2: 40, y2: 180, label: "03L/21R" },
        { id: "r2", x1: 160, y1: 20, x2: 160, y2: 180, label: "03R/21L" },
      ],
      terminals: [
        { id: "intl", points: "65,60 135,60 130,110 70,110", label: "Terminal A (Intl)" },
        { id: "dom", points: "65,115 135,115 130,150 70,150", label: "Terminal B (Dom)" },
      ],
    },
    regionAirports: [
      { code: "CPT", name: "Cape Town International Airport", city: "Cape Town" },
      { code: "DUR", name: "King Shaka International Airport", city: "Durban" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "High Altitude African Powerhouse",
      content: "At 5,558 ft elevation, JNB requires careful fuel and weight planning for long-haul takeoffs. The terminal complex is logically laid out with domestic and international wings in a single linear structure. Lounges are excellent, and the Gautrain link is world class.",
      rating: 4.2,
      date: "2026-05-12",
    },
    publicReviews: [
      { id: "p1", author: "Sipho M.", rating: 4, text: "Very easy to connect to domestic flights. The Gautrain takes you straight into Sandton safely.", date: "2026-05-28" },
    ],
  },
  {
    id: "ken",
    code: "NBO",
    name: "Jomo Kenyatta International Airport",
    city: "Nairobi",
    country: "Kenya",
    lat: -1.3192,
    lon: 36.9275,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 100, x2: 180, y2: 100, label: "06/24" },
      ],
      terminals: [
        { id: "t1a", points: "60,60 90,65 85,90 55,85", label: "T1A" },
        { id: "t1e", points: "110,60 140,65 135,90 105,90", label: "T1E" },
      ],
    },
    regionAirports: [
      { code: "MBA", name: "Moi International Airport", city: "Mombasa" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Gateway to East Africa",
      content: "Jomo Kenyatta Airport is a vital regional hub. The newly built Terminal 1A is a massive improvement, providing a spacious and air-conditioned environment. The single-runway operation is handled efficiently by ATC.",
      rating: 3.9,
      date: "2026-04-15",
    },
    publicReviews: [
      { id: "p1", author: "Kipchumba J.", rating: 4, text: "T1A is modern and clean. Security screening was orderly. Quick taxi connection.", date: "2026-06-02" },
    ],
  },
  {
    id: "mar",
    code: "CMN",
    name: "Mohammed V International Airport",
    city: "Casablanca",
    country: "Morocco",
    lat: 33.3675,
    lon: -7.5899,
    blueprint: {
      runways: [
        { id: "r1", x1: 20, y1: 50, x2: 180, y2: 50, label: "17R/35L" },
        { id: "r2", x1: 20, y1: 150, x2: 180, y2: 150, label: "17L/35R" },
      ],
      terminals: [
        { id: "t1", points: "50,80 100,80 95,110 55,110", label: "Terminal 1" },
        { id: "t2", points: "110,80 160,80 155,110 115,110", label: "Terminal 2" },
      ],
    },
    regionAirports: [
      { code: "RAK", name: "Marrakesh Menara Airport", city: "Marrakesh" },
      { code: "AGA", name: "Agadir–Al Massira Airport", city: "Agadir" },
    ],
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: "Strategic Mediterranean and African Connector",
      content: "Mohammed V Airport serves as a vital bridge between Europe and West Africa. Terminal 1 is modern, while Terminal 2 can feel crowded during transit banks. Passport control queue management has improved, and train connections to Casablanca are handy.",
      rating: 3.8,
      date: "2026-03-24",
    },
    publicReviews: [
      { id: "p1", author: "Yassine B.", rating: 4, text: "Immigration was smooth. Direct train into Casablanca station is right in the basement.", date: "2026-05-18" },
    ],
  },
]
