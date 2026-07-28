import React, { useState, useMemo, useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import { motion, AnimatePresence } from "framer-motion"
import { X, Plane, Star, Send, MapPin, Award, User, Navigation, ChevronRight, ChevronLeft, Lock, Unlock, Trash2, Check, Edit, Eye, EyeOff, HelpCircle } from "lucide-react"
import { TOP_AIRPORTS, AirportData, Review } from "@/lib/airports"

// Database of real-world coordinates for regional airports to ensure accurate map rendering
const REGIONAL_COORDINATES: Record<string, { realLat: number; realLon: number }> = {
  // London regional
  LGW: { realLat: 51.1537, realLon: -0.1821 },
  STN: { realLat: 51.8860, realLon: 0.2389 },
  LCY: { realLat: 51.5048, realLon: 0.0495 },
  // Paris regional
  ORY: { realLat: 48.7262, realLon: 2.3652 },
  NCE: { realLat: 43.6653, realLon: 7.2150 },
  LYS: { realLat: 45.7256, realLon: 5.0812 },
  // Frankfurt regional
  MUC: { realLat: 48.3537, realLon: 11.7860 },
  HAM: { realLat: 53.6304, realLon: 9.9882 },
  DUS: { realLat: 51.2895, realLon: 6.7668 },
  // JFK regional
  EWR: { realLat: 40.6895, realLon: -74.1745 },
  LGA: { realLat: 40.7769, realLon: -73.8740 },
  BOS: { realLat: 42.3656, realLon: -71.0096 },
  // YYZ regional
  YUL: { realLat: 45.4706, realLon: -73.7408 },
  YVR: { realLat: 49.1967, realLon: -123.1815 },
  YOW: { realLat: 45.3197, realLon: -75.6673 },
  // MEX regional
  CUN: { realLat: 21.0367, realLon: -86.8771 },
  GDL: { realLat: 20.5218, realLon: -103.3112 },
  MTY: { realLat: 25.7785, realLon: -100.1068 },
  // GRU regional
  GIG: { realLat: -22.8134, realLon: -43.2506 },
  CGH: { realLat: -23.6273, realLon: -46.6576 },
  CNF: { realLat: -19.6244, realLon: -43.9719 },
  // EZE regional
  AEP: { realLat: -34.5592, realLon: -58.4156 },
  COR: { realLat: -31.3110, realLon: -64.2080 },
  MDZ: { realLat: -32.8317, realLon: -68.7929 },
  // BOG regional
  MDE: { realLat: 6.1644, realLon: -75.4227 },
  CLO: { realLat: 3.5432, realLon: -76.3816 },
  CTG: { realLat: 10.4485, realLon: -75.5129 },
  // MAD regional
  BCN: { realLat: 41.2974, realLon: 2.0833 },
  AGP: { realLat: 36.6749, realLon: -4.4991 },
  ALC: { realLat: 38.2822, realLon: -0.5582 },
  // FCO regional
  MXP: { realLat: 45.6300, realLon: 8.7230 },
  LIN: { realLat: 45.4450, realLon: 9.2780 },
  VCE: { realLat: 45.5050, realLon: 12.3520 },
  // AMS regional
  RTM: { realLat: 51.9569, realLon: 4.4372 },
  EIN: { realLat: 51.4501, realLon: 5.3745 },
  BRU: { realLat: 50.9010, realLon: 4.4844 },
  // ZRH regional
  GVA: { realLat: 46.2381, realLon: 6.1089 },
  BSL: { realLat: 47.5900, realLon: 7.5290 },
  // ATH regional
  SKG: { realLat: 40.5197, realLon: 22.9709 },
  HER: { realLat: 35.3396, realLon: 25.1803 },
  RHO: { realLat: 36.4054, realLon: 28.0861 },
  // IST regional
  SAW: { realLat: 40.8986, realLon: 29.3092 },
  ESB: { realLat: 40.1281, realLon: 32.9951 },
  ADB: { realLat: 38.2924, realLon: 27.1570 },
  // SVO regional
  DME: { realLat: 55.4088, realLon: 37.9061 },
  VKO: { realLat: 55.5915, realLon: 37.2614 },
  LED: { realLat: 59.8003, realLon: 30.2625 },
  // HND regional
  NRT: { realLat: 35.7720, realLon: 140.3929 },
  KIX: { realLat: 34.4320, realLon: 135.2300 },
  NGO: { realLat: 34.8584, realLon: 136.8054 },
  // PEK regional
  PKX: { realLat: 39.5098, realLon: 116.4105 },
  PVG: { realLat: 31.1443, realLon: 121.8053 },
  CAN: { realLat: 23.3924, realLon: 113.2988 },
  // DEL regional
  BOM: { realLat: 19.0896, realLon: 72.8656 },
  BLR: { realLat: 13.1986, realLon: 77.7066 },
  MAA: { realLat: 12.9941, realLon: 80.1805 },
  // ICN regional
  GMP: { realLat: 37.5583, realLon: 126.7906 },
  CJU: { realLat: 33.5113, realLon: 126.4930 },
  // SIN regional
  XSP: { realLat: 1.4168, realLon: 103.8680 },
  KUL: { realLat: 2.7456, realLon: 101.7099 },
  // BKK regional
  DMK: { realLat: 13.9126, realLon: 100.6068 },
  HKT: { realLat: 8.1132, realLon: 98.3169 },
  CNX: { realLat: 18.7708, realLon: 98.9626 },
  // CGK regional
  DPS: { realLat: -8.7482, realLon: 115.1672 },
  SUB: { realLat: -7.3798, realLon: 112.7847 },
  // MNL regional
  CRK: { realLat: 15.1860, realLon: 120.5600 },
  CEB: { realLat: 10.3075, realLon: 123.9794 },
  // HAN regional
  SGN: { realLat: 10.8188, realLon: 106.6519 },
  DAD: { realLat: 16.0439, realLon: 108.1994 },
  // SYD regional
  MEL: { realLat: -37.6690, realLon: 144.8410 },
  BNE: { realLat: -27.3842, realLon: 153.1175 },
  PER: { realLat: -31.9385, realLon: 115.9672 },
  // AKL regional
  WLG: { realLat: -41.3272, realLon: 174.8076 },
  CHC: { realLat: -43.4864, realLon: 172.5369 },
  // DXB regional
  DWC: { realLat: 24.8962, realLon: 55.1612 },
  AUH: { realLat: 24.4330, realLon: 54.6511 },
  SHJ: { realLat: 25.3286, realLon: 55.5172 },
  // DOH regional
  DOH2: { realLat: 25.2611, realLon: 51.5650 },
  // RUH regional
  JED: { realLat: 21.6796, realLon: 39.1565 },
  DMM: { realLat: 26.4711, realLon: 49.7978 },
  // CAI regional
  HRG: { realLat: 27.1783, realLon: 33.7994 },
  SSH: { realLat: 27.9774, realLon: 34.3946 },
  // JNB regional
  CPT: { realLat: -33.9715, realLon: 18.6021 },
  DUR: { realLat: -29.6144, realLon: 31.1197 },
  // NBO regional
  MBA: { realLat: -4.0348, realLon: 39.5900 },
  // CMN regional
  RAK: { realLat: 31.6069, realLon: -8.0363 },
  AGA: { realLat: 30.3250, realLon: -9.5451 }
}

// Dynamically import the EarthCanvas to prevent Next.js SSR issues
const EarthCanvas = dynamic(() => import("./earth-canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center justify-center text-center text-neutral-400 font-mono text-sm gap-3">
      <div className="w-10 h-10 border-2 border-neutral-200 border-t-blue-500 rounded-full animate-spin" />
      <span className="tracking-widest uppercase text-xs">Preparing Earth...</span>
    </div>
  ),
})

// Helper to find or procedurally generate data for regional airports clicked in the list
const getAirportData = (code: string, parentAirport?: AirportData): AirportData => {
  const found = TOP_AIRPORTS.find((a) => a.code === code)
  if (found) return found

  const name =
    parentAirport?.regionAirports.find((r) => r.code === code)?.name ||
    `${code} International Airport`
  const city =
    parentAirport?.regionAirports.find((r) => r.code === code)?.city || "Regional City"

  // Procedural runway design
  const runways = [
    { id: "pr1", x1: 25, y1: 60, x2: 175, y2: 60, label: "09/27" },
    { id: "pr2", x1: 25, y1: 140, x2: 175, y2: 140, label: "10L/28R" },
  ]
  const terminals = [
    { id: "pt1", points: "75,80 125,80 115,120 85,120", label: "Main Terminal" },
  ]

  // Determine real-world coordinates for the OpenStreetMap frame
  const regCoord = REGIONAL_COORDINATES[code]
  const realLat = regCoord ? regCoord.realLat : (parentAirport ? (parentAirport.realLat || parentAirport.lat) + (Math.random() - 0.5) * 0.15 : undefined)
  const realLon = regCoord ? regCoord.realLon : (parentAirport ? (parentAirport.realLon || parentAirport.lon) + (Math.random() - 0.5) * 0.15 : undefined)

  return {
    id: code.toLowerCase(),
    code,
    name,
    city,
    country: parentAirport?.country || "Regional Country",
    lat: parentAirport ? parentAirport.lat + (Math.random() - 0.5) * 1.5 : 0,
    lon: parentAirport ? parentAirport.lon + (Math.random() - 0.5) * 1.5 : 0,
    realLat,
    realLon,
    blueprint: { runways, terminals },
    regionAirports: [], // Empty to prevent recursion
    officialReview: {
      reviewer: "Captain Edward Vance",
      title: `Tactical Operations Assessment: ${code}`,
      content: parentAirport?.country === "Indonesia"
        ? `Approaches into ${name} (${city}) are highly efficient. The local airspace is well managed, and runway conditions are kept to excellent international standards. Terminal layout offers standard transit routing with reliable baggage transfers. A solid hub supporting the main network.`
        : `Approaches into ${name} (${city}) are highly efficient. The local airspace is well managed, and runway conditions are kept to excellent international standards. Terminal layout offers standard transit routing with reliable baggage transfers. A solid regional hub supporting the main network.`,
      rating: 4.0,
      date: "2026-06-01",
    },
    publicReviews: [
      {
        id: "pr-1",
        author: "Marcus Aurelius",
        rating: 4,
        text: parentAirport?.country === "Indonesia"
          ? "Clean, efficient terminal. Fast passport control."
          : "Clean, efficient regional terminal. Fast passport control.",
        date: "2026-06-04",
      },
    ],
  }
}

const AIRPORT_IMAGES: Record<string, string[]> = {
  LHR: [
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1483450388369-9ed95738483c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=600&q=80",
  ],
  CDG: [
    "https://images.unsplash.com/photo-1490430657723-4d607c1503fc?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1464013778555-8e74d85513e4?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=600&q=80",
  ],
  FRA: [
    "https://images.unsplash.com/photo-1561542320-9a18cd340469?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1531645902047-9759777bed2f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=600&q=80",
  ],
  JFK: [
    "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1577749002825-249c04b407c6?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  ],
  HND: [
    "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  ],
  ICN: [
    "https://images.unsplash.com/photo-1535139269073-616e2b42c2c5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  ],
  SIN: [
    "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1525596662741-e94ff9926de3?auto=format&fit=crop&w=600&q=80",
  ],
  DXB: [
    "https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=600&q=80",
  ],
  DOH: [
    "https://images.unsplash.com/photo-1544016768-982d1554f0b9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?auto=format&fit=crop&w=600&q=80",
  ],
  IST: [
    "https://images.unsplash.com/photo-1565130838609-c3a870d67426?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1529074963764-98f45c47344b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1527838832700-50592524df75?auto=format&fit=crop&w=600&q=80",
  ]
}

const DEFAULT_AIRPORT_IMAGES = [
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1483450388369-9ed95738483c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=600&q=80",
]

function GlassFilter() {
  return (
    <svg className="hidden">
      <defs>
        <filter
          id="container-glass"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          {/* Generate turbulent noise for distortion */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05 0.05"
            numOctaves="1"
            seed="1"
            result="turbulence"
          />

          {/* Blur the turbulence pattern slightly */}
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />

          {/* Displace the source graphic with the noise */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurredNoise"
            scale="70"
            xChannelSelector="R"
            yChannelSelector="B"
            result="displaced"
          />

          {/* Apply overall blur on the final result */}
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />

          {/* Output the result */}
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371 // Radius of the earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const d = R * c // Distance in km
  return d
}

interface GlobeProps {
  className?: string
  userLocation?: { lat: number; lon: number } | null
}

export default function Globe({ className = "", userLocation }: GlobeProps) {
  const [selectedAirport, setSelectedAirport] = useState<AirportData | null>(null)
  const [showUserLocationPopup, setShowUserLocationPopup] = useState(false)
  const [activeAirport, setActiveAirport] = useState<AirportData | null>(null)
  const [customReviews, setCustomReviews] = useState<Record<string, Review[]>>({})
  const [currentImgIndex, setCurrentImgIndex] = useState(0)
  const [cameraDistance, setCameraDistance] = useState(6.0)
  const [londonFlythrough, setLondonFlythrough] = useState(false)
  const [showLondon3DMap, setShowLondon3DMap] = useState(false)
  const [mapLoading, setMapLoading] = useState(true)

  // Form states for adding community reviews
  const [reviewerName, setReviewerName] = useState("")
  const [reviewRating, setReviewerRating] = useState(5)
  const [reviewText, setReviewText] = useState("")

  // Admin Mode states
  const [isAdmin, setIsAdmin] = useState(false)
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [adminPasswordInput, setAdminPasswordInput] = useState("")
  const [loginError, setLoginError] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  // Custom official reviews overrides (airport code -> official review override)
  const [customOfficialReviews, setCustomOfficialReviews] = useState<Record<string, {
    reviewer: string
    title: string
    content: string
    rating: number
    date: string
  }>>({})

  // Deleted community reviews tracker (set of deleted review IDs)
  const [deletedReviewIds, setDeletedReviewIds] = useState<Record<string, boolean>>({})

  // Editing state for the official review form
  const [isEditingOfficial, setIsEditingOfficial] = useState(false)
  const [editOfficialReviewer, setEditOfficialReviewer] = useState("")
  const [editOfficialTitle, setEditOfficialTitle] = useState("")
  const [editOfficialContent, setEditOfficialContent] = useState("")
  const [editOfficialRating, setEditOfficialRating] = useState(5)

  // Tutorial State
  const [showTutorial, setShowTutorial] = useState(false)

  // Flattened list of all airports (hubs + regional airports) with coordinates resolved
  const flatAirports = useMemo(() => {
    const list: Array<{
      code: string
      name: string
      city: string
      country: string
      lat: number
      lon: number
      isRegional: boolean
      parentAirport?: AirportData
      realAirport?: AirportData
    }> = []

    TOP_AIRPORTS.forEach((hub) => {
      // Add the hub itself
      list.push({
        code: hub.code,
        name: hub.name,
        city: hub.city,
        country: hub.country,
        lat: hub.lat,
        lon: hub.lon,
        isRegional: false,
        realAirport: hub,
      })

      // Add regional airports under this hub
      if (hub.regionAirports) {
        hub.regionAirports.forEach((regional) => {
          // Look up coordinates in REGIONAL_COORDINATES
          const coords = REGIONAL_COORDINATES[regional.code]
          const lat = coords ? coords.realLat : hub.lat
          const lon = coords ? coords.realLon : hub.lon
          list.push({
            code: regional.code,
            name: regional.name,
            city: regional.city,
            country: hub.country, // Inherit country from parent hub
            lat,
            lon,
            isRegional: hub.country !== "Indonesia",
            parentAirport: hub,
          })
        })
      }
    })

    return list
  }, [])

  // 5 closest airports (including regional airports) sorted by distance
  const sortedClosestAirports = useMemo(() => {
    if (!userLocation) return []
    return flatAirports
      .map((item) => {
        const dist = haversineDistance(
          userLocation.lat,
          userLocation.lon,
          item.lat,
          item.lon
        )
        return { ...item, dist }
      })
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 5)
  }, [userLocation, flatAirports])

  // Check localStorage on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const forceTutorial = urlParams.get("tutorial") === "true"
    const hasSeen = localStorage.getItem("hasSeenGlobeTutorial") === "true"
    if (forceTutorial || !hasSeen) {
      setShowTutorial(true)
    }
  }, [])

  // Sync active viewed airport with the primary indicator clicked on the globe
  useEffect(() => {
    if (selectedAirport && activeAirport && selectedAirport.regionAirports?.some(r => r.code === activeAirport.code)) {
      setCurrentImgIndex(0)
      setReviewerName("")
      setReviewerRating(5)
      setReviewText("")
      setIsEditingOfficial(false)
      return
    }
    setActiveAirport(selectedAirport)
    setCurrentImgIndex(0)
    // Clear form inputs
    setReviewerName("")
    setReviewerRating(5)
    setReviewText("")
    setIsEditingOfficial(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAirport])

  // Handle London LHR cloud flythrough transition triggers
  useEffect(() => {
    if (selectedAirport && selectedAirport.code === "LHR") {
      setLondonFlythrough(true)
      const timer = setTimeout(() => {
        setShowLondon3DMap(true)
      }, 1500)
      return () => clearTimeout(timer)
    } else {
      setLondonFlythrough(false)
      setShowLondon3DMap(false)
      setMapLoading(true)
    }
  }, [selectedAirport])

  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Reset scroll container position when the active airport changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0
    }
  }, [activeAirport])

  // Submit handler for user reviews
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeAirport || !reviewText.trim()) return

    const newReview: Review = {
      id: `user-${Date.now()}`,
      author: reviewerName.trim() || "Anonymous Traveler",
      rating: reviewRating,
      text: reviewText.trim(),
      date: new Date().toISOString().split("T")[0],
    }

    setCustomReviews((prev) => ({
      ...prev,
      [activeAirport.code]: [...(prev[activeAirport.code] || []), newReview],
    }))

    // Reset fields
    setReviewerName("")
    setReviewerRating(5)
    setReviewText("")
  }

  // Combined list of public reviews (default + user added)
  const displayedReviews = useMemo(() => {
    if (!activeAirport) return []
    const defaults = activeAirport.publicReviews || []
    const custom = customReviews[activeAirport.code] || []
    return [...defaults, ...custom].filter(rev => !deletedReviewIds[rev.id])
  }, [activeAirport, customReviews, deletedReviewIds])

  // List of all airports in this region for the popup selector
  const regionalSelectionList = useMemo(() => {
    if (!selectedAirport) return []
    return [selectedAirport, ...selectedAirport.regionAirports]
  }, [selectedAirport])

  // Dynamically compute/override official inspector reviews (blank content, by Mr Boulton)
  const officialReview = useMemo(() => {
    if (!activeAirport) return null
    const custom = customOfficialReviews[activeAirport.code]
    if (custom) return custom
    return {
      ...activeAirport.officialReview,
      reviewer: "Mr Boulton",
      title: "",
      content: "Blank",
    }
  }, [activeAirport, customOfficialReviews])

  // Admin handlers
  const startEditingOfficial = () => {
    if (officialReview) {
      setEditOfficialReviewer(officialReview.reviewer)
      setEditOfficialTitle(officialReview.title)
      setEditOfficialContent(officialReview.content)
      setEditOfficialRating(officialReview.rating)
      setIsEditingOfficial(true)
    }
  }

  const handleDeleteCommunityReview = (id: string) => {
    setDeletedReviewIds((prev) => ({
      ...prev,
      [id]: true,
    }))
  }

  return (
    <>
      <style>
        {`
          @keyframes scan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
          }
          @keyframes float-cloud-right {
            0% { transform: translateX(-450px); }
            100% { transform: translateX(100vw); }
          }
          @keyframes float-cloud-left {
            0% { transform: translateX(100vw); }
            100% { transform: translateX(-450px); }
          }
          /* Hide scrollbar for Chrome, Safari and Opera */
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          /* Hide scrollbar for IE, Edge and Firefox */
          .no-scrollbar {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
          }
        `}
      </style>

      {/* Main Full-Viewport Canvas Wrapper */}
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#d0eefb] via-[#f1f5f9] to-[#dbebfe] dark:from-[#0b1329] dark:via-[#080d1a] dark:to-[#0f172a] select-none ${className}`}>
        
        {/* Animated Background Clouds (z-0, behind the transparent 3D Canvas) */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden transition-all duration-[1500ms] ease-in-out"
          style={{
            transform: londonFlythrough ? "scale(6) translateZ(0)" : "scale(1) translateZ(0)",
            opacity: londonFlythrough ? 0 : 1,
            filter: londonFlythrough ? "blur(8px)" : "blur(0px)"
          }}
        >
          {/* Cloud 1 */}
          <div 
            className="absolute top-[10%] w-[380px] h-[220px]" 
            style={{ 
              animation: "float-cloud-right 140s linear infinite",
              animationDelay: "-30s"
            }}
          >
            <svg viewBox="0 0 200 120" fill="currentColor" className="w-full h-full text-white/85 dark:text-blue-900/35 filter blur-[0.5px] drop-shadow-[0_10px_20px_rgba(0,0,0,0.06)] dark:drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
              <path d="M30,80 C30,65 45,55 60,55 C68,55 75,58 80,63 C88,50 108,50 118,63 C125,58 135,60 140,70 C155,70 165,82 160,95 C155,108 140,110 130,110 L50,110 C35,110 30,95 30,80 Z" />
            </svg>
          </div>

          {/* Cloud 2 */}
          <div 
            className="absolute top-[35%] w-[480px] h-[280px]" 
            style={{ 
              animation: "float-cloud-left 190s linear infinite",
              animationDelay: "-70s"
            }}
          >
            {/* Blurred Cloud Path */}
            <svg viewBox="0 0 200 120" fill="currentColor" className="w-full h-full text-white/90 dark:text-blue-900/40 filter blur-[1px] drop-shadow-[0_12px_24px_rgba(0,0,0,0.07)] dark:drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]">
              <path d="M40,90 C40,78 50,70 62,70 C68,70 74,72 78,76 C85,63 105,60 115,72 C120,68 130,70 135,78 C145,78 152,86 150,96 C148,106 138,108 130,108 L60,108 C48,108 40,100 40,90 Z" />
            </svg>
            {/* Sharp Text Watermarks */}
            <svg viewBox="0 0 200 120" className="absolute inset-0 w-full h-full">
              {/* Text grandstoob + © on top */}
              <text x="95" y="92" textAnchor="middle" fill="#475569" opacity="0.18" className="dark:fill-[#334155] font-mono text-[7px] font-extrabold tracking-wider uppercase select-none pointer-events-none">grandstoob ©</text>
              {/* Subtitle web design under grandstoob */}
              <text x="95" y="98.5" textAnchor="middle" fill="#475569" opacity="0.14" className="dark:fill-[#334155] font-mono text-[4px] font-extrabold tracking-wider uppercase select-none pointer-events-none">web design</text>
            </svg>
          </div>

          {/* Cloud 3 */}
          <div 
            className="absolute top-[65%] w-[320px] h-[190px]" 
            style={{ 
              animation: "float-cloud-right 160s linear infinite",
              animationDelay: "-110s"
            }}
          >
            <svg viewBox="0 0 200 120" fill="currentColor" className="w-full h-full text-white/80 dark:text-blue-900/30 filter blur-[1px] drop-shadow-[0_8px_16px_rgba(0,0,0,0.05)] dark:drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]">
              <path d="M30,80 C30,65 45,55 60,55 C68,55 75,58 80,63 C88,50 108,50 118,63 C125,58 135,60 140,70 C155,70 165,82 160,95 C155,108 140,110 130,110 L50,110 C35,110 30,95 30,80 Z" />
            </svg>
          </div>

          {/* Cloud 4 */}
          <div 
            className="absolute top-[5%] w-[580px] h-[340px]" 
            style={{ 
              animation: "float-cloud-left 250s linear infinite",
              animationDelay: "-150s"
            }}
          >
            <svg viewBox="0 0 250 150" fill="currentColor" className="w-full h-full text-white/75 dark:text-blue-900/25 filter blur-[1.5px] drop-shadow-[0_8px_16px_rgba(0,0,0,0.04)] dark:drop-shadow-[0_8px_16px_rgba(0,0,0,0.3)]">
              <path d="M50,110 C50,95 65,85 80,85 C88,85 95,88 100,93 C110,75 135,75 148,93 C155,88 168,90 175,102 C190,102 202,115 195,130 C190,145 175,148 160,148 L80,148 C62,148 50,138 50,110 Z" />
            </svg>
          </div>

          {/* Cloud 5 */}
          <div 
            className="absolute top-[55%] w-[420px] h-[250px]" 
            style={{ 
              animation: "float-cloud-right 210s linear infinite",
              animationDelay: "-180s"
            }}
          >
            <svg viewBox="0 0 200 120" fill="currentColor" className="w-full h-full text-white/85 dark:text-blue-900/35 filter blur-[0.5px] drop-shadow-[0_10px_20px_rgba(0,0,0,0.06)] dark:drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
              <path d="M40,90 C40,78 50,70 62,70 C68,70 74,72 78,76 C85,63 105,60 115,72 C120,68 130,70 135,78 C145,78 152,86 150,96 C148,106 138,108 130,108 L60,108 C48,108 40,100 40,90 Z" />
            </svg>
          </div>
        </div>
        
        {/* 3D Earth Canvas (slides left when drawer is open, zooms and blurs out during London flythrough) */}
        {(() => {
          const offset = (selectedAirport || showUserLocationPopup) ? -120 : 0
          const scale = londonFlythrough ? 1.4 : 1.0
          return (
            <div 
              className="absolute inset-0 z-10 transition-all duration-[1200ms] ease-in-out"
              style={{
                opacity: londonFlythrough ? 0 : 1,
                filter: londonFlythrough ? "blur(12px) brightness(0.6)" : "blur(0px) brightness(1)",
                transform: `translateX(${offset}px) scale(${scale})`,
                pointerEvents: londonFlythrough ? "none" : "auto",
              }}
            >
              <EarthCanvas
                selectedAirport={selectedAirport}
                activeAirport={activeAirport}
                onSelectAirport={(airport) => {
                  setSelectedAirport(airport)
                  setActiveAirport(airport)
                  setShowUserLocationPopup(false)
                }}
                userLocation={userLocation || null}
                onCameraDistanceChange={setCameraDistance}
                zoomToUser={showUserLocationPopup}
                onSelectUserLocation={() => {
                  setShowUserLocationPopup(true)
                  setSelectedAirport(null)
                }}
              />
            </div>
          )
        })()}

        {/* Floating Help/Tutorial Toggle Button */}
        {!selectedAirport && (
          <button
            onClick={() => setShowTutorial(!showTutorial)}
            className={`absolute top-6 right-6 z-30 p-2.5 rounded-full border transition-all pointer-events-auto shadow-md ${
              showTutorial
                ? "text-blue-600 bg-blue-500/15 border-blue-500/30 hover:bg-blue-500/25 shadow-blue-500/10"
                : "text-neutral-500 hover:text-neutral-800 bg-white/40 hover:bg-white/60 border-white/80 dark:bg-black/40 dark:hover:bg-black/60 dark:border-neutral-800"
            }`}
            title="Toggle Tutorial"
          >
            <HelpCircle className="w-5 h-5 animate-pulse" />
          </button>
        )}

        {/* Branding Watermark */}
        <div 
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none select-none text-center transition-all duration-500 ease-out"
          style={{
            opacity: Math.max(0, Math.min(1, (cameraDistance - 4.2) / (5.2 - 4.2))),
            transform: `translate(-50%, ${cameraDistance < 4.2 ? "15px" : "0px"})`,
            visibility: cameraDistance <= 4.2 ? "hidden" : "visible"
          }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-800/70 dark:text-neutral-200/70 font-mono">
            AirlinerGlobal<span className="text-emerald-500 dark:text-emerald-400 font-extrabold">.com</span>
          </p>
        </div>

        {/* Interactive User Location / Nearest Airports Finder Card */}
        <AnimatePresence>
          {showUserLocationPopup && userLocation && (
            <motion.div
              initial={{ opacity: 0, x: 80, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              className="absolute right-6 md:right-24 lg:right-36 top-6 bottom-6 w-[90%] sm:w-[460px] z-30 flex flex-col pointer-events-auto"
            >
              {/* Liquid Glass Background Sheet */}
              <div className="absolute inset-0 z-0 rounded-[2.5rem] bg-white/20 dark:bg-black/60 border border-white/50 shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(0,0,0,0.9),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.85),inset_1px_1px_1px_-0.5px_rgba(0,0,0,0.6),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.6),inset_0_0_6px_6px_rgba(0,0,0,0.12),inset_0_0_2px_2px_rgba(0,0,0,0.06),0_0_12px_rgba(255,255,255,0.15)] dark:shadow-[0_0_8px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3.5px_rgba(255,255,255,0.09),inset_-3px_-3px_0.5px_-3.5px_rgba(255,255,255,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.6),inset_0_0_6px_6px_rgba(255,255,255,0.12),inset_0_0_2px_2px_rgba(255,255,255,0.06),0_0_12px_rgba(0,0,0,0.15)] backdrop-blur-xl" />
              <div
                className="absolute inset-0 isolate -z-10 overflow-hidden rounded-[2.5rem]"
                style={{ backdropFilter: 'url("#container-glass")' }}
              />

              {/* Card Container Content */}
              <div className="relative z-10 w-full h-full flex flex-col overflow-hidden rounded-[2.5rem]">
                {/* Header Section */}
                <div className="px-6 py-5 flex items-center justify-between border-b border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/30">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-500/20 dark:border-emerald-500/30">
                      <User className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">
                        YOUR GEOLOCATION
                      </span>
                      <h2 className="text-base font-extrabold text-neutral-800 dark:text-neutral-100 flex items-center gap-2">
                        Location Radar
                        <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-md font-mono">
                          GPS ACTIVE
                        </span>
                      </h2>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowUserLocationPopup(false)}
                    className="p-2 text-neutral-500 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-white bg-white/40 dark:bg-black/40 hover:bg-white/60 dark:hover:bg-black/60 border border-white/80 dark:border-white/10 rounded-full transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Scrollable list */}
                <div className="flex-1 overflow-y-auto no-scrollbar p-5 md:p-6 pb-12 md:pb-16 flex flex-col gap-6 min-h-0 bg-white/5 dark:bg-black/20">
                  {/* Location coordinates card */}
                  <div className="p-4 bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/10 rounded-2xl flex flex-col gap-2 shadow-inner">
                    <div className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 tracking-wider uppercase flex items-center gap-1.5">
                      <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                      Coordinates Readout
                    </div>
                    <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                      <div className="bg-neutral-900/5 dark:bg-white/5 p-2.5 rounded-xl border border-white/40 dark:border-white/10">
                         <div className="text-[9px] text-neutral-500 dark:text-neutral-400 uppercase font-bold">LATITUDE</div>
                         <div className="text-neutral-800 dark:text-neutral-200 font-extrabold text-sm mt-0.5">{userLocation.lat.toFixed(6)}°</div>
                      </div>
                      <div className="bg-neutral-900/5 dark:bg-white/5 p-2.5 rounded-xl border border-white/40 dark:border-white/10">
                         <div className="text-[9px] text-neutral-500 dark:text-neutral-400 uppercase font-bold">LONGITUDE</div>
                         <div className="text-neutral-800 dark:text-neutral-200 font-extrabold text-sm mt-0.5">{userLocation.lon.toFixed(6)}°</div>
                      </div>
                    </div>
                  </div>

                  {/* Nearest Airports List */}
                  <div className="flex flex-col gap-3">
                    <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 tracking-wider uppercase flex items-center gap-1.5">
                      <Plane className="w-4 h-4 text-emerald-600" />
                      Closest Airports
                    </span>

                    <div className="flex flex-col gap-2.5">
                      {sortedClosestAirports.map((item) => (
                        <button
                          key={item.code}
                          onClick={() => {
                            if (item.isRegional && item.parentAirport) {
                              setSelectedAirport(item.parentAirport)
                              const details = getAirportData(item.code, item.parentAirport)
                              setActiveAirport(details)
                            } else if (item.realAirport) {
                              setSelectedAirport(item.realAirport)
                              setActiveAirport(item.realAirport)
                            }
                            setShowUserLocationPopup(false)
                          }}
                          className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-white/50 dark:border-white/10 bg-white/30 dark:bg-white/5 hover:bg-white/50 dark:hover:bg-white/10 hover:border-neutral-200/30 dark:hover:border-white/20 transition-all text-left group shadow-sm"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="text-xs px-2.5 py-1 rounded-lg font-extrabold font-mono bg-emerald-600/10 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 dark:border-emerald-500/30 shadow-sm flex-shrink-0">
                              {item.code}
                            </span>
                            <div className="truncate min-w-0">
                              <div className="text-xs font-extrabold truncate leading-tight text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5">
                                {item.name}
                                {item.isRegional && (
                                  <span className="text-[9px] bg-neutral-200/80 dark:bg-white/10 text-neutral-600 dark:text-neutral-400 px-1 py-0.5 rounded font-mono font-bold flex-shrink-0">
                                    REGIONAL
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium">
                                {item.city}, {item.country}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 dark:border-emerald-500/30 px-2 py-0.5 rounded-md">
                              {Math.round(item.dist).toLocaleString()} km
                            </span>
                            <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Liquid Glass Pop-up Card */}
        <AnimatePresence>
          {selectedAirport && activeAirport && (
            <motion.div
              initial={{ opacity: 0, x: 80, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              className="absolute right-6 md:right-24 lg:right-36 top-6 bottom-6 w-[90%] sm:w-[460px] z-30 flex flex-col pointer-events-auto"
            >
              {/* Liquid Glass Background Sheet */}
              <div className="absolute inset-0 z-0 rounded-[2.5rem] bg-white/20 dark:bg-black/60 border border-white/50 shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(0,0,0,0.9),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.85),inset_1px_1px_1px_-0.5px_rgba(0,0,0,0.6),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.6),inset_0_0_6px_6px_rgba(0,0,0,0.12),inset_0_0_2px_2px_rgba(0,0,0,0.06),0_0_12px_rgba(255,255,255,0.15)] dark:shadow-[0_0_8px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3.5px_rgba(255,255,255,0.09),inset_-3px_-3px_0.5px_-3.5px_rgba(255,255,255,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.6),inset_0_0_6px_6px_rgba(255,255,255,0.12),inset_0_0_2px_2px_rgba(255,255,255,0.06),0_0_12px_rgba(0,0,0,0.15)] backdrop-blur-xl" />
              <div
                className="absolute inset-0 isolate -z-10 overflow-hidden rounded-[2.5rem]"
                style={{ backdropFilter: 'url("#container-glass")' }}
              />

              {/* Card Container Content */}
              <div className="relative z-10 w-full h-full flex flex-col overflow-hidden rounded-[2.5rem]">
                {/* Header Section */}
                <div className="px-6 py-5 flex items-center justify-between border-b border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/30">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-500/10 text-blue-600 rounded-2xl border border-blue-500/20 dark:border-blue-500/30">
                      <Plane className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase">
                        {activeAirport.city}, {activeAirport.country}
                      </span>
                      <h2 className="text-base font-extrabold text-neutral-800 dark:text-neutral-100 flex items-center gap-2">
                        {activeAirport.name}
                        <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded-md font-mono">
                          {activeAirport.code}
                        </span>
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Admin Toggle Button */}
                    <button
                      onClick={() => {
                        if (isAdmin) {
                          setIsAdmin(false)
                        } else {
                          setShowAdminLogin(!showAdminLogin)
                          setAdminPasswordInput("")
                          setLoginError("")
                          setShowPassword(false)
                        }
                      }}
                      title={isAdmin ? "Disable Admin Mode" : "Enable Admin Mode"}
                      className={`p-2 rounded-full border transition-all ${
                        isAdmin
                          ? "text-emerald-600 bg-emerald-500/15 border-emerald-500/30 hover:bg-emerald-500/25 shadow-sm shadow-emerald-500/10"
                          : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-white bg-white/40 dark:bg-black/40 hover:bg-white/60 dark:hover:bg-black/60 border-white/80 dark:border-white/10"
                      }`}
                    >
                      {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    </button>

                    {/* Close button - Reset zoom & clear selected (hidden for London LHR) */}
                    {activeAirport.code !== "LHR" && (
                      <button
                        onClick={() => setSelectedAirport(null)}
                        className="p-2 text-neutral-500 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-white bg-white/40 dark:bg-black/40 hover:bg-white/60 dark:hover:bg-black/60 border-white/80 dark:border-white/10 rounded-full transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Admin Password Login Form */}
                {showAdminLogin && !isAdmin && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="px-6 py-3 bg-neutral-900 text-white border-b border-neutral-800 flex flex-col gap-1.5 animate-in fade-in slide-in-from-top-2 duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase font-mono">
                        Enter Admin Password (admin)
                      </span>
                      <button
                        onClick={() => setShowAdminLogin(false)}
                        className="text-neutral-400 hover:text-white text-[10px] font-mono"
                      >
                        Cancel
                      </button>
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        if (adminPasswordInput === "admin") {
                          setIsAdmin(true)
                          setShowAdminLogin(false)
                          setAdminPasswordInput("")
                          setLoginError("")
                          setShowPassword(false)
                        } else {
                          setLoginError("Invalid Password")
                        }
                      }}
                      className="flex gap-2"
                    >
                      <div className="relative flex-1">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Password"
                          value={adminPasswordInput}
                          onChange={(e) => setAdminPasswordInput(e.target.value)}
                          className="w-full bg-neutral-800 border border-neutral-700 rounded-lg pl-2.5 pr-9 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-200 focus:outline-none"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <button
                        type="submit"
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg font-bold transition-colors"
                      >
                        Login
                      </button>
                    </form>
                    {loginError && (
                      <span className="text-[10px] text-red-400 font-mono">
                        {loginError}
                      </span>
                    )}
                  </motion.div>
                )}

                {/* Main Content Area (Single scrollable column) */}
                <div
                  ref={scrollContainerRef}
                  className="flex-1 overflow-y-auto no-scrollbar p-5 md:p-6 pb-12 md:pb-16 flex flex-col gap-6 min-h-0 bg-white/5 dark:bg-black/20"
                >
                  
                  {/* Card 1: Geographical OSM Map */}
                  {(() => {
                    const mapLat = activeAirport.realLat !== undefined ? activeAirport.realLat : activeAirport.lat
                    const mapLon = activeAirport.realLon !== undefined ? activeAirport.realLon : activeAirport.lon
                    return (
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 tracking-wider uppercase flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-blue-500" />
                          Geographical Location Map
                        </span>
                        <div className="relative w-full aspect-[16/10] bg-slate-950/20 rounded-3xl border border-white/20 shadow-inner overflow-hidden">
                          {activeAirport.code === "LHR" ? (
                            <iframe
                              width="100%"
                              height="100%"
                              style={{ border: 0, borderRadius: "1.5rem" }}
                              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15671.206170020983!2d-0.47335107223127937!3d51.4689529884537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48767234cdc56de9%3A0x8fe7535543f64167!2sHeathrow%20Airport!5e1!3m2!1sen!2sau!4v1781275308102!5m2!1sen!2sau"
                              allowFullScreen={true}
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            />
                          ) : (
                            <iframe
                              width="100%"
                              height="100%"
                              style={{ border: 0, borderRadius: "1.5rem", filter: "contrast(1.05) brightness(0.95)" }}
                              src={`https://www.openstreetmap.org/export/embed.html?bbox=${mapLon - 0.03}%2C${mapLat - 0.02}%2C${mapLon + 0.03}%2C${mapLat + 0.02}&layer=mapnik&marker=${mapLat}%2C${mapLon}`}
                            />
                          )}
                        </div>
                      </div>
                    )
                  })()}

                  {/* Card 2: Click-through Image Gallery / Carousel */}
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 tracking-wider uppercase flex items-center gap-1.5">
                      <Send className="w-4 h-4 text-blue-500" />
                      Terminal Gallery (Click to cycle)
                    </span>
                    <div
                      onClick={(e) => {
                        const images = AIRPORT_IMAGES[activeAirport.code] || DEFAULT_AIRPORT_IMAGES
                        setCurrentImgIndex((prev) => (prev + 1) % images.length)
                      }}
                      className="relative w-full aspect-[16/10] rounded-3xl border border-white/20 overflow-hidden shadow-md cursor-pointer group"
                    >
                      {(() => {
                        const images = AIRPORT_IMAGES[activeAirport.code] || DEFAULT_AIRPORT_IMAGES
                        return (
                          <>
                            <img
                              src={images[currentImgIndex]}
                              alt={`${activeAirport.name} terminal`}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            
                            {/* Left Chevron (Prev) */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                setCurrentImgIndex((prev) => (prev - 1 + images.length) % images.length)
                              }}
                              className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white/80 hover:text-white border border-white/10 backdrop-blur-sm z-20 transition-all opacity-0 group-hover:opacity-100"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            
                            {/* Right Chevron (Next) */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                setCurrentImgIndex((prev) => (prev + 1) % images.length)
                              }}
                              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white/80 hover:text-white border border-white/10 backdrop-blur-sm z-20 transition-all opacity-0 group-hover:opacity-100"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>

                            {/* Carousel Dot Indicators */}
                            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                              {images.map((_, idx) => (
                                <span
                                  key={idx}
                                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                                    idx === currentImgIndex ? "bg-white scale-125 shadow" : "bg-white/40"
                                  }`}
                                />
                              ))}
                            </div>
                          </>
                        )
                      })()}
                    </div>
                  </div>

                  {/* Card 3: Regional Airports Selector */}
                  {regionalSelectionList.length > 1 && (
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 tracking-wider uppercase flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-blue-500" />
                        Airports in this Region
                      </span>
                      
                      <div className="flex flex-col gap-1.5 bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/10 p-2 rounded-2xl">
                        {regionalSelectionList.map((item) => {
                          const isItemActive = activeAirport.code === item.code
                          return (
                            <button
                              key={item.code}
                              onClick={() => {
                                const details = getAirportData(item.code, selectedAirport)
                                setActiveAirport(details)
                                setCurrentImgIndex(0)
                              }}
                              className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all text-left ${
                                isItemActive
                                  ? "bg-blue-600/15 border-blue-500/30 text-blue-800 font-semibold dark:bg-blue-500/20 dark:border-blue-500/40 dark:text-blue-200"
                                  : "bg-white/30 border-white/50 hover:bg-white/50 border-neutral-100 hover:border-neutral-200/30 text-neutral-700 dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10 dark:text-neutral-300"
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`text-[10px] px-2 py-0.5 rounded font-bold font-mono ${
                                    isItemActive
                                      ? "bg-blue-600 text-white shadow-sm"
                                      : "bg-neutral-200/60 text-neutral-600 dark:bg-white/10 dark:text-neutral-400"
                                  }`}
                                >
                                  {item.code}
                                </span>
                                <div className="truncate min-w-0">
                                  <div className={`text-xs font-bold truncate leading-tight ${
                                    isItemActive ? "dark:text-blue-200" : "dark:text-neutral-200"
                                  }`}>
                                    {item.name}
                                  </div>
                                  <div className="text-[9px] text-neutral-500 dark:text-neutral-400 leading-none">
                                    {item.city}
                                  </div>
                                </div>
                              </div>
                              <ChevronRight
                                className={`w-3.5 h-3.5 flex-shrink-0 transition-transform ${
                                  isItemActive ? "text-blue-600 dark:text-blue-400 translate-x-0.5" : "text-neutral-400 dark:text-neutral-500"
                                }`}
                              />
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Card 4: Official Inspector Review */}
                  {officialReview && (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 tracking-wider uppercase flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-blue-500" />
                          Official Inspector Review
                        </span>
                        
                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (isEditingOfficial) {
                                setIsEditingOfficial(false)
                              } else {
                                startEditingOfficial()
                              }
                            }}
                            className="text-[10px] font-bold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 bg-white/40 hover:bg-white/60 dark:bg-white/5 dark:hover:bg-white/15 px-2 py-1 rounded-md border border-neutral-200/30 dark:border-white/10 transition-all flex items-center gap-1"
                          >
                            <Edit className="w-3 h-3" />
                            {isEditingOfficial ? "Cancel" : "Edit"}
                          </button>
                        )}
                      </div>

                      <div className="p-4 rounded-2xl bg-neutral-900 text-white border border-neutral-800 shadow-xl relative overflow-hidden">
                        <Award className="absolute right-4 bottom-4 w-24 h-24 text-white/5 opacity-5 pointer-events-none" />

                        {isEditingOfficial ? (
                          /* Admin Edit Form */
                          <form
                            onSubmit={(e) => {
                              e.preventDefault()
                              setCustomOfficialReviews(prev => ({
                                ...prev,
                                [activeAirport.code]: {
                                  reviewer: editOfficialReviewer,
                                  title: editOfficialTitle,
                                  content: editOfficialContent,
                                  rating: editOfficialRating,
                                  date: new Date().toISOString().split("T")[0],
                                }
                              }))
                              setIsEditingOfficial(false)
                            }}
                            className="relative z-10 flex flex-col gap-3"
                          >
                            {/* Rating Selector */}
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-neutral-400 font-mono">Rating:</span>
                              <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    key={star}
                                    type="button"
                                    onClick={() => setEditOfficialRating(star)}
                                    className="text-yellow-400 focus:outline-none"
                                  >
                                    <Star
                                      className={`w-4 h-4 fill-current ${
                                        star <= editOfficialRating
                                          ? "text-yellow-400"
                                          : "text-neutral-700 hover:text-yellow-200"
                                      }`}
                                    />
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Title Input */}
                            <div className="flex flex-col gap-1">
                              <label className="text-[9px] font-mono text-neutral-400">Review Title:</label>
                              <input
                                type="text"
                                value={editOfficialTitle}
                                onChange={(e) => setEditOfficialTitle(e.target.value)}
                                className="bg-neutral-800 border border-neutral-700 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="Review Title (optional)"
                              />
                            </div>

                            {/* Review Content Input */}
                            <div className="flex flex-col gap-1">
                              <label className="text-[9px] font-mono text-neutral-400">Review Content:</label>
                              <textarea
                                value={editOfficialContent}
                                onChange={(e) => setEditOfficialContent(e.target.value)}
                                rows={3}
                                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                                placeholder="Review Content..."
                              />
                            </div>

                            {/* Reviewer Name Input */}
                            <div className="flex flex-col gap-1">
                              <label className="text-[9px] font-mono text-neutral-400">Reviewer Name:</label>
                              <input
                                type="text"
                                value={editOfficialReviewer}
                                onChange={(e) => setEditOfficialReviewer(e.target.value)}
                                className="bg-neutral-800 border border-neutral-700 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="Reviewer Name"
                              />
                            </div>

                            {/* Save Button */}
                            <button
                              type="submit"
                              className="w-full mt-1.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                            >
                              <Check className="w-3.5 h-3.5" />
                              Save Changes
                            </button>
                          </form>
                        ) : (
                          /* Read-only Display */
                          <>
                            <div className="flex justify-between items-start gap-4">
                              <div>
                                <div className="flex items-center gap-1 text-yellow-400">
                                  {Array.from({ length: 5 }).map((_, idx) => (
                                    <Star
                                      key={idx}
                                      className={`w-3 h-3 fill-current ${
                                        idx < Math.floor(officialReview.rating)
                                          ? "text-yellow-400"
                                          : "text-neutral-700"
                                      }`}
                                    />
                                  ))}
                                  <span className="text-[9px] font-bold text-yellow-400 ml-1 font-mono">
                                    {officialReview.rating.toFixed(1)}
                                  </span>
                                </div>
                                {officialReview.title && (
                                  <h3 className="text-xs font-extrabold mt-1 tracking-tight text-neutral-100">
                                    "{officialReview.title}"
                                  </h3>
                                )}
                              </div>
                              
                              <div className="text-right text-[9px] font-mono text-neutral-400">
                                {officialReview.date}
                              </div>
                            </div>

                            {officialReview.content && (
                              <p className="text-[11px] text-neutral-300 leading-relaxed mt-2.5 italic font-serif">
                                {officialReview.content}
                              </p>
                            )}

                            <div className="mt-3.5 pt-2 border-t border-neutral-800 flex items-center justify-between text-[9px] font-mono text-neutral-400">
                              <span className="font-bold text-blue-400 uppercase tracking-widest">
                                INSPECTION LOG // 02-B
                              </span>
                              <span>BY: {officialReview.reviewer}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Card 5: Community Reviews & Add Form */}
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 tracking-wider uppercase flex items-center gap-1.5">
                        <User className="w-4 h-4 text-blue-500" />
                        Community Reviews ({displayedReviews.length})
                      </span>

                      {/* Scrollable list */}
                      <div className="overflow-y-auto max-h-[200px] pr-1 flex flex-col gap-2 bg-white/20 dark:bg-black/30 border border-white/10 dark:border-white/10 p-2.5 rounded-2xl">
                        {displayedReviews.length === 0 ? (
                          <div className="text-center text-xs text-neutral-500 dark:text-neutral-400 py-6 italic">
                            No community reviews yet.
                          </div>
                        ) : (
                          displayedReviews.map((rev) => (
                            <div
                              key={rev.id}
                              className="p-2.5 bg-white/40 dark:bg-black/40 border border-neutral-100/30 dark:border-white/5 rounded-xl flex flex-col gap-1 shadow-sm relative group/review"
                            >
                              <div className="flex justify-between items-center text-[9px]">
                                <span className="font-bold text-neutral-800 dark:text-neutral-100">
                                  {rev.author}
                                </span>
                                <span className="text-neutral-400 dark:text-neutral-500 font-mono">
                                  {rev.date}
                                </span>
                              </div>
                              <div className="flex items-center text-yellow-400 gap-0.5">
                                {Array.from({ length: 5 }).map((_, idx) => (
                                  <Star
                                    key={idx}
                                    className={`w-2.5 h-2.5 fill-current ${
                                      idx < rev.rating
                                        ? "text-yellow-400"
                                        : "text-neutral-300 dark:text-neutral-700"
                                    }`}
                                  />
                                ))}
                              </div>
                              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-snug mt-1 font-light pr-6">
                                {rev.text}
                              </p>

                              {/* Admin Delete Button */}
                              {isAdmin && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCommunityReview(rev.id)}
                                  title="Delete Review"
                                  className="absolute right-2.5 bottom-2.5 p-1 bg-red-500/10 hover:bg-red-500 text-red-600 hover:text-white rounded border border-red-500/20 hover:border-transparent transition-all"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Add Review Form */}
                    <form
                      onSubmit={handleAddReview}
                      className="bg-white/20 dark:bg-black/30 border border-white/10 dark:border-white/10 p-3 rounded-2xl flex flex-col gap-2"
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={reviewerName}
                          onChange={(e) => setReviewerName(e.target.value)}
                          className="bg-white/50 dark:bg-black/50 border border-neutral-200/30 dark:border-white/10 rounded-lg px-2 py-1 text-xs text-neutral-800 dark:text-neutral-200 placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        
                        {/* Star selector */}
                        <div className="flex items-center justify-end gap-1">
                          <span className="text-[9px] text-neutral-500 dark:text-neutral-400 font-medium mr-1 select-none">
                            Rating:
                          </span>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewerRating(star)}
                                className="text-yellow-400 focus:outline-none"
                              >
                                <Star
                                  className={`w-3.5 h-3.5 fill-current ${
                                    star <= reviewRating
                                      ? "text-yellow-400"
                                      : "text-neutral-300 dark:text-neutral-700 hover:text-yellow-200"
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="relative">
                        <textarea
                          placeholder="Share your experience at this airport..."
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          required
                          rows={2}
                          className="w-full bg-white/50 dark:bg-black/50 border border-neutral-200/30 dark:border-white/10 rounded-lg px-2 py-1.5 text-xs text-neutral-800 dark:text-neutral-200 placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none pr-10"
                        />
                        <button
                          type="submit"
                          className="absolute right-2 bottom-3 p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors focus:outline-none font-semibold"
                        >
                          <Send className="w-3 h-3" />
                        </button>
                      </div>
                    </form>
                  </div>

                </div>
              </div>
            </motion.div>
          )}

          {/* Liquid Glass Tutorial Modal for first-time users */}
          {showTutorial && !selectedAirport && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: "-50%", y: "-45%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.9, x: "-50%", y: "-45%" }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              className="absolute top-1/2 left-1/2 z-50 w-[90%] max-w-[380px] p-6 flex flex-col items-center text-center gap-4 pointer-events-auto"
            >
              {/* Liquid Glass Background Sheet */}
              <div className="absolute inset-0 z-0 rounded-[1.8rem] bg-white/20 dark:bg-black/60 border border-white/50 shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(0,0,0,0.9),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.85),inset_1px_1px_1px_-0.5px_rgba(0,0,0,0.6),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.6),inset_0_0_6px_6px_rgba(0,0,0,0.12),inset_0_0_2px_2px_rgba(0,0,0,0.06),0_0_12px_rgba(255,255,255,0.15)] dark:shadow-[0_0_8px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3.5px_rgba(255,255,255,0.09),inset_-3px_-3px_0.5px_-3.5px_rgba(255,255,255,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.6),inset_0_0_6px_6px_rgba(255,255,255,0.12),inset_0_0_2px_2px_rgba(255,255,255,0.06),0_0_12px_rgba(0,0,0,0.15)] backdrop-blur-xl" />
              <div
                className="absolute inset-0 isolate -z-10 overflow-hidden rounded-[1.8rem]"
                style={{ backdropFilter: 'url("#container-glass")' }}
              />

              {/* Icon & Message */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="p-2 bg-blue-500/10 text-blue-600 rounded-xl border border-blue-500/20 mb-2">
                  <Navigation className="w-5 h-5 animate-pulse rotate-45" />
                </div>
                <h3 className="text-xs font-bold text-neutral-800 dark:text-neutral-100 uppercase tracking-wider">
                  Globe Navigation
                </h3>
                <p className="text-[11px] text-black font-semibold leading-relaxed mt-1.5 dark:text-white">
                  Drag the globe to orbit & scroll to zoom.<br />
                  Click any blinking blue dot to inspect.
                </p>
              </div>

              {/* Cancel Button */}
              <button
                onClick={() => {
                  localStorage.setItem("hasSeenGlobeTutorial", "true")
                  setShowTutorial(false)
                }}
                className="relative z-10 w-full py-1.5 bg-neutral-200/80 hover:bg-neutral-300/80 dark:bg-neutral-800/80 dark:hover:bg-neutral-700/80 text-neutral-800 dark:text-neutral-200 text-[11px] font-bold rounded-xl transition-all border border-neutral-300/30 dark:border-neutral-700/30"
              >
                Cancel
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cloud Flythrough Fog Overlay Effect */}
        <div 
          className={`absolute inset-0 pointer-events-none z-[20] transition-all duration-[1500ms] ease-in-out ${
            londonFlythrough ? "opacity-100 backdrop-blur-md bg-slate-950/35" : "opacity-0 backdrop-blur-none bg-transparent"
          }`}
        />

        {/* London 3D Map Dashboard Panel */}
        <AnimatePresence>
          {showLondon3DMap && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute left-6 top-6 bottom-6 right-6 sm:right-[500px] md:right-[560px] lg:right-[640px] z-[25] rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl bg-slate-950/80 backdrop-blur-xl flex flex-col pointer-events-auto transition-all duration-[800ms] ease-out"
            >
              {/* Sleek Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-3">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">London Heathrow</h2>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setSelectedAirport(null)
                  }}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-bold font-mono transition-all hover:scale-105 animate-pulse"
                >
                  Back to Earth
                </button>
              </div>

              {/* Iframe Area */}
              <div className="flex-1 w-full h-full relative bg-slate-950">
                {mapLoading && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-slate-950/90 backdrop-blur-sm transition-all duration-500">
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      {/* Rotating compass HUD ring */}
                      <span className="absolute inset-0 rounded-full border border-blue-500/30 border-dashed animate-[spin_8s_linear_infinite]" />
                      {/* Outer pulsing circle */}
                      <span className="absolute w-8 h-8 rounded-full bg-blue-500/20 animate-ping" />
                      {/* Innermost pulsing light */}
                      <span className="relative w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]" />
                    </div>
                    <span className="text-[10px] font-bold font-mono tracking-[0.25em] text-blue-400 uppercase animate-pulse">
                      Loading Map...
                    </span>
                  </div>
                )}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15671.206170020983!2d-0.47335107223127937!3d51.4689529884537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48767234cdc56de9%3A0x8fe7535543f64167!2sHeathrow%20Airport!5e1!3m2!1sen!2sau!4v1781275308102!5m2!1sen!2sau" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoading(false)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <GlassFilter />
    </>
  )
}
