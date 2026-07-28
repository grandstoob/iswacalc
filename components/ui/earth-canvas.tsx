"use client"

import React, { useRef, Suspense, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, useTexture, Html, Text } from "@react-three/drei"
import * as THREE from "three"
import { TOP_AIRPORTS, AirportData } from "@/lib/airports"

// List of airport codes to display on the globe and use for flights
const ACTIVE_AIRPORT_CODES = [
  "LHR", "CDG", "FRA", "JFK", "HND", "ICN", "SIN", "DXB", "DOH", "IST",
  "YYZ", "MEX", "GRU", "EZE", "BOG", "CAI", "JNB", "NBO", "CMN", "SYD", "AKL",
  "BKK", "CGK", "MNL", "HAN", "DEL"
]

// Longitude offset in degrees to shift pins to the right (East) on the globe
const LONGITUDE_OFFSET = 0.0

// Helper function to convert lat/lon to 3D Cartesian coordinates (Three.js Sphere alignment)
const convertLatLngToVector3 = (lat: number, lon: number, radius: number): THREE.Vector3 => {
  const phi = (90 - lat) * (Math.PI / 180)
  // Apply longitude offset and wrap to Three.js standard sphere UV mapping
  const theta = (lon + LONGITUDE_OFFSET + 180) * (Math.PI / 180)
  
  const x = -radius * Math.sin(phi) * Math.cos(theta)
  const y = radius * Math.cos(phi)
  const z = radius * Math.sin(phi) * Math.sin(theta)
  
  return new THREE.Vector3(x, y, z)
}

// Helper to calculate distance between two coordinates (lat/lon)
const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  let dLat = lat1 - lat2
  let dLon = lon1 - lon2
  if (dLon > 180) dLon -= 360
  if (dLon < -180) dLon += 360
  return dLat * dLat + dLon * dLon
}

interface Flight {
  id: string
  airline: string
  airlineColor: string
  flightNo: string
  sourceCode: string
  targetCode: string
  sourcePos: THREE.Vector3
  targetPos: THREE.Vector3
  curve: THREE.QuadraticBezierCurve3
  progress: number
  speed: number
  opacity: number
}

const AIRLINES = [
  { name: "Emirates", code: "EK", color: "#ef4444" },
  { name: "British Airways", code: "BA", color: "#3b82f6" },
  { name: "Singapore Airlines", code: "SQ", color: "#eab308" },
  { name: "Air France", code: "AF", color: "#10b981" },
  { name: "Lufthansa", code: "LH", color: "#f97316" },
  { name: "Delta Air Lines", code: "DL", color: "#ec4899" },
  { name: "Japan Airlines", code: "JL", color: "#f43f5e" },
  { name: "Korean Air", code: "KE", color: "#06b6d4" },
  { name: "Qatar Airways", code: "QR", color: "#8b5cf6" }
]

interface EarthMeshProps {
  selectedAirport: AirportData | null
  onSelectAirport: (airport: AirportData | null) => void
  earthRef: React.RefObject<THREE.Mesh>
  userLocation: { lat: number; lon: number } | null
  onSelectUserLocation?: () => void
}

function PlaneModel({ flight }: { flight: Flight }) {
  // Livery settings based on airline name
  const livery = React.useMemo(() => {
    const name = flight.airline
    let fuselageColor = "#ffffff"
    let wingColor = "#ffffff"
    let tailColor = flight.airlineColor
    let hasGoldStripe = false
    let tailStripes: { color: string; pos: [number, number, number]; size: [number, number, number] }[] = []

    if (name === "Korean Air") {
      fuselageColor = "#bae6fd" // sky blue
      wingColor = "#e2e8f0"
    } else if (name === "Qatar Airways") {
      fuselageColor = "#f1f5f9" // light grey
      wingColor = "#cbd5e1"
      tailColor = "#500724" // burgundy
    } else if (name === "Emirates") {
      // UAE flag stripes on tail fin
      tailColor = "#ffffff"
      tailStripes = [
        { color: "#ef4444", pos: [0.05, 0.4, 1.4], size: [0.02, 0.2, 0.2] }, // Red
        { color: "#10b981", pos: [0.05, 0.6, 1.2], size: [0.02, 0.2, 0.2] }, // Green
        { color: "#171717", pos: [0.05, 0.2, 1.2], size: [0.02, 0.2, 0.2] }  // Black
      ]
    } else if (name === "British Airways") {
      tailColor = "#1e3a8a" // navy blue
      tailStripes = [
        { color: "#ef4444", pos: [0.05, 0.5, 1.3], size: [0.02, 0.3, 0.2] } // red ribbon
      ]
    } else if (name === "Singapore Airlines") {
      hasGoldStripe = true
      tailColor = "#0f172a" // navy blue
      tailStripes = [
        { color: "#eab308", pos: [0.05, 0.6, 1.3], size: [0.02, 0.15, 0.2] } // gold bird logo
      ]
    } else if (name === "Air France") {
      tailColor = "#ffffff"
      tailStripes = [
        { color: "#1d4ed8", pos: [0.05, 0.5, 1.2], size: [0.02, 0.3, 0.1] }, // blue stripe
        { color: "#ef4444", pos: [0.05, 0.4, 1.4], size: [0.02, 0.3, 0.1] }  // red stripe
      ]
    } else if (name === "Lufthansa") {
      tailColor = "#1e3a8a" // deep blue
      tailStripes = [
        { color: "#f59e0b", pos: [0.05, 0.4, 1.3], size: [0.02, 0.3, 0.3] } // yellow circle
      ]
    } else if (name === "Delta Air Lines") {
      tailColor = "#1e3a8a" // navy blue
      tailStripes = [
        { color: "#ef4444", pos: [0.05, 0.5, 1.3], size: [0.02, 0.2, 0.2] } // red widget
      ]
    } else if (name === "Japan Airlines") {
      tailColor = "#ffffff"
      tailStripes = [
        { color: "#ef4444", pos: [0.05, 0.5, 1.3], size: [0.02, 0.3, 0.3] } // red JAL crane circle
      ]
    }

    return { fuselageColor, wingColor, tailColor, hasGoldStripe, tailStripes }
  }, [flight])

  return (
    <group>
      {/* Fuselage - top is tail 0.15 at +Z, bottom is nose 0.3 at -Z */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.15, 0.3, 3, 8]} />
        <meshStandardMaterial color={livery.fuselageColor} roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Gold stripe for Singapore Airlines */}
      {livery.hasGoldStripe && (
        <mesh position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.31, 0.31, 1.2, 8]} />
          <meshStandardMaterial color="#eab308" roughness={0.3} metalness={0.2} />
        </mesh>
      )}
      
      {/* Wings - positioned towards nose at -Z */}
      <mesh position={[0, 0, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[4.5, 0.08, 0.8]} />
        <meshStandardMaterial color={livery.wingColor} roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Tail fin horizontal - positioned towards tail at +Z */}
      <mesh position={[0, 0, 1.3]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.08, 0.4]} />
        <meshStandardMaterial color={livery.wingColor} roughness={0.3} metalness={0.2} />
      </mesh>
      
      {/* Tail fin vertical - positioned towards tail at +Z */}
      <mesh position={[0, 0.4, 1.3]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.8, 0.4]} />
        <meshStandardMaterial color={livery.tailColor} roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Livery Tail Fin Detail Stripes */}
      {livery.tailStripes.map((stripe, index) => (
        <mesh key={index} position={stripe.pos} castShadow>
          <boxGeometry args={stripe.size} />
          <meshStandardMaterial color={stripe.color} roughness={0.3} metalness={0.2} />
        </mesh>
      ))}

      {/* Cockpit Window Glow - positioned towards nose at -Z, tilted downwards */}
      <mesh position={[0, 0.2, -1.2]} rotation={[-Math.PI / 6, 0, 0]}>
        <boxGeometry args={[0.35, 0.15, 0.3]} />
        <meshBasicMaterial color="#06b6d4" />
      </mesh>
    </group>
  )
}

function AntarcticaLabel({ earthRef }: { earthRef: React.RefObject<THREE.Mesh> }) {
  // Calculate position in Antarctica: lat: -82, lon: 0
  const position = React.useMemo(() => convertLatLngToVector3(-82, 0, 1.502), [])

  return (
    <Text
      position={position}
      color="#71717a"
      fillOpacity={0.26}
      fontSize={0.075}
      fontWeight="bold"
      anchorX="center"
      anchorY="middle"
      onUpdate={(self) => {
        const normal = position.clone().normalize()
        const proj = normal.clone().multiplyScalar(normal.y)
        const north = new THREE.Vector3(0, 1, 0).sub(proj).normalize()
        const east = new THREE.Vector3().crossVectors(north, normal).normalize()
        const matrix = new THREE.Matrix4()
        matrix.makeBasis(east, north, normal)
        self.quaternion.setFromRotationMatrix(matrix)

        // Set polygon offset to prevent depth fighting/clipping at close distance
        const mat = (Array.isArray(self.material) ? self.material[0] : self.material) as THREE.Material
        if (mat) {
          mat.polygonOffset = true
          mat.polygonOffsetFactor = -10
          mat.polygonOffsetUnits = -10
          mat.needsUpdate = true
        }
      }}
    >
      cgb
    </Text>
  )
}

interface AirportPinProps {
  airport: AirportData
  position: THREE.Vector3
  isSelected: boolean
  onSelectAirport: (airport: AirportData | null) => void
  earthRef: React.RefObject<THREE.Mesh>
}

function AirportPin({ airport, position, isSelected, onSelectAirport, earthRef }: AirportPinProps) {
  const htmlRef = useRef<HTMLDivElement>(null)

  useFrame(({ camera }) => {
    if (!htmlRef.current || !earthRef.current) return

    // Calculate pin world position based on Earth's rotation
    const pinWorldPos = position.clone().applyEuler(earthRef.current.rotation)

    // Vector from pin to camera
    const toCamera = camera.position.clone().sub(pinWorldPos)

    // Unit normal vector (pointing outwards from sphere surface)
    const normal = pinWorldPos.clone().normalize()

    // Visibility horizon condition (dot product of outward normal and vector to camera)
    const isVisible = normal.dot(toCamera) > 0

    htmlRef.current.style.display = isVisible ? "block" : "none"
    htmlRef.current.style.pointerEvents = isVisible ? "auto" : "none"
  })

  return (
    <Html
      position={position}
      center
      distanceFactor={6}
      style={{ transition: "all 0.3s ease" }}
      className="hover:!z-50 transition-all duration-200"
    >
      <div ref={htmlRef}>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onSelectAirport(airport)
          }}
          className="relative group flex items-center justify-center w-8 h-8 focus:outline-none"
        >
          {/* Glowing Outer Radar Pulse (Neon Blue) */}
          <span
            className="absolute w-6 h-6 rounded-full bg-blue-500/30 pointer-events-none"
            style={{
              animation: "radar-pulse 1.6s infinite cubic-bezier(0.215, 0.61, 0.355, 1)",
            }}
          />

          {/* Aviation HUD Target / Airplane Marker */}
          <svg
            viewBox="0 0 24 24"
            className={`w-6 h-6 transition-all duration-300 fill-none stroke-current stroke-[2] drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] ${
              isSelected
                ? "text-cyan-400 scale-125 drop-shadow-[0_0_12px_rgba(34,211,238,1)]"
                : "text-blue-500 group-hover:text-cyan-400 group-hover:scale-110"
            }`}
          >
            {/* Rotating dashed compass/radar ring */}
            <circle
              cx="12"
              cy="12"
              r="8.5"
              strokeDasharray="2 3"
              className="stroke-[1] opacity-70 animate-hud-spin"
            />
            
            {/* HUD Airplane / Flight Path Vector symbol */}
            <circle
              cx="12"
              cy="12"
              r="2.5"
              className={`stroke-white stroke-[1.2] ${
                isSelected ? "fill-cyan-400" : "fill-blue-500 group-hover:fill-cyan-400"
              }`}
            />
            {/* FPV Wings */}
            <line x1="4" y1="12" x2="8" y2="12" strokeLinecap="round" />
            <line x1="16" y1="12" x2="20" y2="12" strokeLinecap="round" />
            {/* FPV Tail */}
            <line x1="12" y1="4" x2="12" y2="8" strokeLinecap="round" />
          </svg>

          {/* Hover Label */}
          <div
            className={`absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/95 text-neutral-800 text-[10px] font-bold px-2 py-0.5 rounded shadow-[0_2px_8px_rgba(0,0,0,0.15)] whitespace-nowrap transition-all duration-300 pointer-events-none tracking-wide flex items-center gap-1 ${
              isSelected
                ? "opacity-100 scale-100"
                : "opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100"
            }`}
          >
            <span className="text-blue-600 font-extrabold">{airport.code}</span>
            <span className="text-neutral-500">|</span>
            <span>{airport.country}</span>
          </div>
        </button>
      </div>
    </Html>
  )
}

interface UserLocationPinProps {
  userLocation: { lat: number; lon: number }
  earthRef: React.RefObject<THREE.Mesh>
  onSelectUserLocation?: () => void
}

function UserLocationPin({ userLocation, earthRef, onSelectUserLocation }: UserLocationPinProps) {
  const htmlRef = useRef<HTMLDivElement>(null)
  const position = React.useMemo(() => {
    return convertLatLngToVector3(userLocation.lat, userLocation.lon, 1.55)
  }, [userLocation])

  useFrame(({ camera }) => {
    if (!htmlRef.current || !earthRef.current) return

    // Calculate world position based on Earth's rotation
    const pinWorldPos = position.clone().applyEuler(earthRef.current.rotation)

    // Vector from pin to camera
    const toCamera = camera.position.clone().sub(pinWorldPos)

    // Unit normal vector
    const normal = pinWorldPos.clone().normalize()

    // Visibility horizon condition
    const isVisible = normal.dot(toCamera) > 0

    htmlRef.current.style.display = isVisible ? "block" : "none"
  })

  return (
    <Html
      position={position}
      center
      distanceFactor={6}
      style={{ transition: "all 0.3s ease" }}
      className="z-40 hover:!z-50 transition-all duration-200"
    >
      <div ref={htmlRef}>
        <button
          onClick={(e) => {
            e.stopPropagation()
            if (onSelectUserLocation) onSelectUserLocation()
          }}
          className="relative flex items-center justify-center w-8 h-8 focus:outline-none pointer-events-auto group"
        >
          {/* Outer Radar Pulse (Green) */}
          <span
            className="absolute w-6 h-6 rounded-full bg-emerald-500/50 pointer-events-none"
            style={{
              animation: "radar-pulse 1.8s infinite cubic-bezier(0.215, 0.61, 0.355, 1)",
            }}
          />
          {/* Inner Glowing Core (Green) */}
          <span
            className="relative w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-[0_0_10px_rgba(16,185,129,0.8)] transition-transform duration-200 group-hover:scale-125"
          />
          {/* Pin Label */}
          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 bg-emerald-950 text-emerald-100 text-[9px] font-extrabold px-2 py-0.5 rounded shadow-lg whitespace-nowrap tracking-wider border border-emerald-500/30 flex items-center gap-1 transition-transform duration-200 group-hover:scale-105">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            YOU ARE HERE
          </div>
        </button>
      </div>
    </Html>
  )
}

// Sub-component to load textures, render Earth mesh, and display the blinking airport pins
function EarthMesh({ selectedAirport, onSelectAirport, earthRef, userLocation, onSelectUserLocation }: EarthMeshProps) {
  // Standard high-definition Three.js textures
  const [colorMap, normalMap, specularMap] = useTexture([
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg",
  ])

  // Configure texture parameters for optimal look
  colorMap.colorSpace = THREE.SRGBColorSpace

  // Filter the database to extract only the active airport records and pre-calculate their 3D vectors
  const airportPins = React.useMemo(() => {
    return TOP_AIRPORTS.filter((a) => ACTIVE_AIRPORT_CODES.includes(a.code)).map((airport) => {
      const position = convertLatLngToVector3(airport.lat, airport.lon, 1.55)
      return { airport, position }
    })
  }, [])

  // Flight state & refs
  const [activeFlights, setActiveFlights] = React.useState<Flight[]>([])
  const activeFlightsRef = useRef<Flight[]>([])
  const flightMeshRefs = useRef<Record<string, THREE.Group | null>>({})

  // Spawning logic
  useEffect(() => {
    const spawnFlight = (initialProgress = 0) => {
      if (activeFlightsRef.current.length >= 18) return
      
      const sourceCode = ACTIVE_AIRPORT_CODES[Math.floor(Math.random() * ACTIVE_AIRPORT_CODES.length)]
      let targetCode = ACTIVE_AIRPORT_CODES[Math.floor(Math.random() * ACTIVE_AIRPORT_CODES.length)]
      while (targetCode === sourceCode) {
        targetCode = ACTIVE_AIRPORT_CODES[Math.floor(Math.random() * ACTIVE_AIRPORT_CODES.length)]
      }
      
      const source = airportPins.find((p) => p.airport.code === sourceCode)
      const target = airportPins.find((p) => p.airport.code === targetCode)
      if (!source || !target) return
      
      const airline = AIRLINES[Math.floor(Math.random() * AIRLINES.length)]
      const flightNo = `${airline.code}${Math.floor(100 + Math.random() * 900)}`
      
      const p1 = source.position.clone()
      const p2 = target.position.clone()
      
      let dir = new THREE.Vector3().addVectors(p1, p2)
      if (dir.lengthSq() < 0.0001) {
        // Handle antipodal points by choosing a direction orthogonal to p1
        const temp = Math.abs(p1.x) > 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0)
        dir.crossVectors(p1, temp).normalize()
      } else {
        dir.normalize()
      }

      const distance = p1.distanceTo(p2)
      const altitude = 1.5 + Math.min(0.4, distance * 0.2)
      const midPoint = dir.clone().multiplyScalar(altitude)
      
      const curve = new THREE.QuadraticBezierCurve3(p1, midPoint, p2)
      const duration = 12 + distance * 8 // 12-20s duration
      const speed = 1 / duration

      const newFlight: Flight = {
        id: Math.random().toString(36).substring(2, 9),
        airline: airline.name,
        airlineColor: airline.color,
        flightNo,
        sourceCode,
        targetCode,
        sourcePos: p1,
        targetPos: p2,
        curve,
        progress: initialProgress,
        speed,
        opacity: initialProgress > 0 ? 1 : 0,
      }
      
      activeFlightsRef.current.push(newFlight)
      setActiveFlights([...activeFlightsRef.current])
    }

    // Spawn multiple initial flights with randomized progress so the globe feels active immediately
    for (let i = 0; i < 8; i++) {
      spawnFlight(Math.random() * 0.8) // Avoid starting too close to 1.0 (landing)
    }

    const interval = setInterval(() => spawnFlight(0), 3000)
    return () => clearInterval(interval)
  }, [airportPins])

  useFrame(({ clock }, delta) => {
    const elapsed = clock.getElapsedTime()
    // Constant slow auto-rotation (spins around its axis) only when no airport is selected
    if (earthRef.current && !selectedAirport) {
      earthRef.current.rotation.y = elapsed * 0.035
    }

    // Update flights
    let finishedFlights = false
    activeFlightsRef.current.forEach((flight) => {
      flight.progress += delta * flight.speed
      if (flight.progress > 1) {
        flight.progress = 1
        finishedFlights = true
      }

      // Calculate opacity for takeoff and landing
      if (flight.progress < 0.1) {
        flight.opacity = flight.progress / 0.1
      } else if (flight.progress > 0.9) {
        flight.opacity = (1 - flight.progress) / 0.1
      } else {
        flight.opacity = 1
      }

      // Update 3D mesh position and rotation
      const group = flightMeshRefs.current[flight.id]
      if (group) {
        const pos = flight.curve.getPointAt(flight.progress)
        group.position.copy(pos)

        // Scale based on progress (takeoff / landing scaling)
        let scale = 1
        if (flight.progress < 0.1) {
          scale = flight.progress / 0.1
        } else if (flight.progress > 0.9) {
          scale = (1 - flight.progress) / 0.1
        }
        group.scale.set(scale * 0.025, scale * 0.025, scale * 0.025)

        // Rotate to align with curve tangent
        const tangent = flight.curve.getTangentAt(flight.progress).normalize()
        const up = pos.clone().normalize()
        const lookTarget = pos.clone().add(tangent)
        const matrix = new THREE.Matrix4()
        matrix.lookAt(pos, lookTarget, up)
        group.quaternion.setFromRotationMatrix(matrix)
      }
    })

    // Clean up finished flights
    if (finishedFlights) {
      activeFlightsRef.current = activeFlightsRef.current.filter((f) => f.progress < 1)
      setActiveFlights([...activeFlightsRef.current])
    }
  })

  // Handles clicking on the Earth surface (closes active panel if clicking empty ocean)
  const handleGlobeClick = (e: any) => {
    e.stopPropagation()
    if (!earthRef.current) return

    // Get click point in mesh local space to factor in active rotation
    const localPoint = earthRef.current.worldToLocal(e.point.clone())
    const radius = 1.5 // Earth sphere radius

    // Inverse Sphere Projection Math
    const yVal = Math.max(-radius, Math.min(radius, localPoint.y))
    const phi = Math.acos(yVal / radius)
    const lat = 90 - phi * (180 / Math.PI)

    const theta = Math.atan2(localPoint.z, -localPoint.x)
    let lon = theta * (180 / Math.PI) - 180 - LONGITUDE_OFFSET
    while (lon > 180) lon -= 360
    while (lon < -180) lon += 360

    // Search database for the closest country
    let closestCountry: AirportData | null = null
    let minDistance = Infinity

    TOP_AIRPORTS.forEach((country) => {
      const dist = getDistance(lat, lon, country.lat, country.lon)
      if (dist < minDistance) {
        minDistance = dist
        closestCountry = country
      }
    })

    // If click is in empty ocean, close the active panel
    const thresholdSq = 450
    if (!closestCountry || minDistance >= thresholdSq) {
      onSelectAirport(null)
    }
  }

  return (
    <group>
      {/* 1. Earth Base Globe */}
      <mesh ref={earthRef} castShadow receiveShadow onClick={handleGlobeClick}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          map={colorMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(0.4, 0.4)}
          roughnessMap={specularMap}
          roughness={0.45}
          metalness={0.1}
          emissiveMap={colorMap}
          emissive={new THREE.Color("#2a2a2a")}
        />

        {/* CSS rules for blinking animations */}
        <Html style={{ display: "none" }}>
          <style>
            {`
              @keyframes radar-pulse {
                0% { transform: scale(0.5); opacity: 1; }
                100% { transform: scale(2.4); opacity: 0; }
              }
              @keyframes dot-breath {
                0%, 100% { transform: scale(0.9); opacity: 0.8; }
                50% { transform: scale(1.1); opacity: 1; }
              }
              @keyframes hud-spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
              .animate-hud-spin {
                transform-origin: 12px 12px;
                animation: hud-spin 15s linear infinite;
              }
            `}
          </style>
        </Html>

        {/* 2. Interactive 3D HTML Blinking Pins */}
        {airportPins.map(({ airport, position }) => (
          <AirportPin
            key={airport.id}
            airport={airport}
            position={position}
            isSelected={selectedAirport?.id === airport.id}
            onSelectAirport={onSelectAirport}
            earthRef={earthRef}
          />
        ))}

        {/* 3. User Location Pin */}
        {userLocation && (
          <UserLocationPin userLocation={userLocation} earthRef={earthRef} onSelectUserLocation={onSelectUserLocation} />
        )}

        {/* Antarctica CGB Text Label */}
        <AntarcticaLabel earthRef={earthRef} />
        
        {/* 4. Active Flights Paths and 3D Planes */}
        {activeFlights.map((flight) => {
          // Generate points along the Bezier curve
          const points = flight.curve.getPoints(30)
          
          return (
            <group key={flight.id}>
              {/* Flight Path Arc */}
              <line>
                <bufferGeometry attach="geometry" onUpdate={(self) => self.setFromPoints(points)} />
                <lineBasicMaterial
                  color={flight.airlineColor}
                  transparent
                  opacity={flight.opacity * 0.25}
                  linewidth={1}
                />
              </line>

              {/* 3D Airplane Mesh */}
              <group
                ref={(el) => {
                  flightMeshRefs.current[flight.id] = el
                }}
                scale={[0.025, 0.025, 0.025]}
              >
                {/* Visual Custom Livery Plane Model */}
                <PlaneModel flight={flight} />
              </group>
            </group>
          )
        })}
      </mesh>
    </group>
  )
}

interface CameraControllerProps {
  selectedAirport: AirportData | null
  activeAirport: AirportData | null
  earthRef: React.RefObject<THREE.Mesh>
  userLocation: { lat: number; lon: number } | null
  zoomToUser: boolean
}

// Component to handle camera animations during state changes
function CameraController({ selectedAirport, activeAirport, earthRef, userLocation, zoomToUser }: CameraControllerProps) {
  const controlsRef = useRef<any>(null)
  const isLockedRef = useRef(false)
  const hasCenteredUserRef = useRef(false)
  const isCenteringUserRef = useRef(false)

  // Track state change to trigger transition lock for selected airports or user location selection
  useEffect(() => {
    isLockedRef.current = true
  }, [selectedAirport, activeAirport, zoomToUser])

  // Track user location updates to trigger a one-time centering transition
  useEffect(() => {
    if (userLocation && !hasCenteredUserRef.current) {
      isCenteringUserRef.current = true
    }
  }, [userLocation])

  useFrame(({ camera }) => {
    // Determine target coordinate zoom position
    let targetCoords: { lat: number; lon: number } | null = null
    if (activeAirport) {
      const lat = activeAirport.realLat !== undefined ? activeAirport.realLat : activeAirport.lat
      const lon = activeAirport.realLon !== undefined ? activeAirport.realLon : activeAirport.lon
      targetCoords = { lat, lon }
    } else if (selectedAirport) {
      const lat = selectedAirport.realLat !== undefined ? selectedAirport.realLat : selectedAirport.lat
      const lon = selectedAirport.realLon !== undefined ? selectedAirport.realLon : selectedAirport.lon
      targetCoords = { lat, lon }
    } else if (zoomToUser && userLocation) {
      targetCoords = userLocation
    }

    if (targetCoords && isLockedRef.current) {
      // 1. Calculate local position of the coordinate target
      const localPos = convertLatLngToVector3(targetCoords.lat, targetCoords.lon, 1.5)
      
      // 2. Transform to world coordinates by applying the Earth's rotation
      const targetPos = localPos.clone()
      if (earthRef.current) {
        targetPos.applyEuler(earthRef.current.rotation)
      }
      
      // 3. Zoomed in camera distance
      const camTarget = targetPos.clone().normalize().multiplyScalar(2.65)

      // 4. Smoothly Lerp Camera Position
      camera.position.lerp(camTarget, 0.08)

      // 5. Smoothly Lerp Controls Target directly to the rotated coordinate
      if (controlsRef.current) {
        controlsRef.current.target.lerp(targetPos, 0.08)
        controlsRef.current.update()
      }

      // 6. Release camera lock when camera reaches near destination
      if (camera.position.distanceTo(camTarget) < 0.02) {
        isLockedRef.current = false
      }
    } else if (userLocation && isCenteringUserRef.current && !selectedAirport && !activeAirport && !zoomToUser) {
      // 1. Calculate local position of the user
      const localPos = convertLatLngToVector3(userLocation.lat, userLocation.lon, 1.5)
      
      // 2. Transform to world coordinates by applying the Earth's rotation
      const targetPos = localPos.clone()
      if (earthRef.current) {
        targetPos.applyEuler(earthRef.current.rotation)
      }
      
      // 3. Target position at camera distance 6.0
      const camTarget = targetPos.clone().normalize().multiplyScalar(6.0)

      // 4. Instantly snap camera position
      camera.position.copy(camTarget)

      // 5. Instantly reset controls target
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0, 0)
        controlsRef.current.update()
      }

      // 6. Complete centering instantly
      isCenteringUserRef.current = false
      hasCenteredUserRef.current = true
    } else if (!selectedAirport && !activeAirport && !zoomToUser && isLockedRef.current) {
      // Lerp OrbitControls target back to the center of the Earth [0,0,0]
      if (controlsRef.current) {
        const center = new THREE.Vector3(0, 0, 0)
        controlsRef.current.target.lerp(center, 0.06)

        // Also smoothly zoom out camera back to maximum distance 6.0
        const camTarget = camera.position.clone().normalize().multiplyScalar(6.0)
        camera.position.lerp(camTarget, 0.06)

        controlsRef.current.update()

        // Release camera lock when center alignment and zoom out are completed
        const currentDistance = camera.position.length()
        if (controlsRef.current.target.distanceTo(center) < 0.01 && Math.abs(currentDistance - 6.0) < 0.02) {
          isLockedRef.current = false
        }
      }
    }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.06}
      minDistance={2.4}
      maxDistance={6.0}
      enablePan={false}
    />
  )
}

function LoadingPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center text-center text-neutral-500 font-mono text-sm gap-3">
      <div className="w-12 h-12 border-2 border-neutral-200 border-t-blue-500 rounded-full animate-spin" />
      <span className="tracking-widest uppercase text-xs">Preparing Earth...</span>
    </div>
  )
}

interface SceneProps {
  selectedAirport: AirportData | null
  activeAirport: AirportData | null
  onSelectAirport: (airport: AirportData | null) => void
  userLocation: { lat: number; lon: number } | null
  onCameraDistanceChange?: (distance: number) => void
  zoomToUser?: boolean
  onSelectUserLocation?: () => void
}

interface CameraTrackerProps {
  onCameraDistanceChange?: (distance: number) => void
}

function CameraDistanceTracker({ onCameraDistanceChange }: CameraTrackerProps) {
  const lastDistanceRef = useRef<number>(6.0)

  useFrame(({ camera }) => {
    if (!onCameraDistanceChange) return
    const dist = camera.position.length()
    // Trigger update if distance changes by more than 0.01 units
    if (Math.abs(dist - lastDistanceRef.current) > 0.01) {
      lastDistanceRef.current = dist
      onCameraDistanceChange(dist)
    }
  })

  return null
}

export default function EarthCanvas({
  selectedAirport,
  activeAirport,
  onSelectAirport,
  userLocation,
  onCameraDistanceChange,
  zoomToUser = false,
  onSelectUserLocation
}: SceneProps) {
  const earthRef = useRef<THREE.Mesh>(null)

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      <Suspense fallback={<LoadingPlaceholder />}>
        <Canvas
          camera={{ position: [0, 0, 6.0], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
          style={{ width: "100%", height: "100%" }}
        >
          {/* High-intensity ambient space lighting for overall visibility */}
          <ambientLight intensity={1.4} />

          {/* Primary key light source (Sun) */}
          <directionalLight position={[8, 3, 5]} intensity={2.8} />

          {/* Secondary fill light source to illuminate the shadowed side of the Earth */}
          <directionalLight position={[-8, -3, -5]} intensity={1.5} />

          {/* Soft atmospheric edge highlight (Ice-blue glow) */}
          <pointLight position={[-8, -2, -5]} intensity={1.2} color="#93c5fd" />

          {/* Renders the Earth and Airport Pins */}
          <EarthMesh
            selectedAirport={selectedAirport}
            onSelectAirport={onSelectAirport}
            earthRef={earthRef}
            userLocation={userLocation}
            onSelectUserLocation={onSelectUserLocation}
          />

          {/* Controls the camera and animates zoom-in on selection */}
          <CameraController
            selectedAirport={selectedAirport}
            activeAirport={activeAirport}
            earthRef={earthRef}
            userLocation={userLocation}
            zoomToUser={zoomToUser}
          />

          {/* Tracks camera zoom/distance changes to hide watermark */}
          <CameraDistanceTracker onCameraDistanceChange={onCameraDistanceChange} />
        </Canvas>
      </Suspense>
    </div>
  )
}
