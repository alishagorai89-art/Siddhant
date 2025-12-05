// src/App.jsx
import { useState } from "react";
import "./App.css";
import heritageBg from "./assets/heritage-bg.png";


// import images (ensure these files exist in src/assets)
import samrat_yantra from "./assets/samrat_yantra.png";
import rama_yantra from "./assets/rama_yantra.png";
import jay_prakash_yantra from "./assets/jay_prakash_yantra.png";
import kapala_yantra from "./assets/kapala_yantra.png";
import misra_yantra from "./assets/misra_yantra.png";
import chakra_yantra from "./assets/chakra_yantra.png";
import dakshinotra_yantra from "./assets/dakshinotra_yantra.png";
import dhruva_protha_yantra from "./assets/dhruva_protha_yantra.png";
import gola_yantra from "./assets/gola_yantra.png";
import bhitti_yantra from "./assets/bhitti_yantra.png";
import nadi_yantra from "./assets/nadi_yantra.png";
import palaka_yantra from "./assets/palaka_yantra.png";
import chapa_yantra from "./assets/chapa_yantra.png";
import digamsa_yantra from "./assets/digamsa_yantra.png";

// leaflet (for MapPicker)
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

/* ---------------- YANTRAS ---------------- */
const YANTRAS = [
  { id: "samrat", name: "Samrat Yantra", image: samrat_yantra },
  { id: "rama", name: "Rama Yantra", image: rama_yantra },
  { id: "jay", name: "Jay Prakash Yantra", image: jay_prakash_yantra },
  { id: "kapala", name: "Kapala Yantra", image: kapala_yantra },
  { id: "misra", name: "Misra Yantra", image: misra_yantra },
  { id: "chakra", name: "Chakra Yantra", image: chakra_yantra },
  { id: "dakshinotra", name: "Dakshinottara Bhitti Yantra", image: dakshinotra_yantra },
  { id: "dhruva", name: "Dhruva Darshak Pattika yantra", image: dhruva_protha_yantra },
  { id: "golayantra", name: "Golayantra Chakra Yantra", image: gola_yantra },
  { id: "bhitti", name: "Bhitti Yantra", image: bhitti_yantra },
  { id: "nadi", name: "Nadi Valaya Yantra", image: nadi_yantra },
  { id: "palaka", name: "Palaka Yantra", image: palaka_yantra },
  { id: "chaapa", name: "Chaapa Yantra", image: chapa_yantra },
  { id: "digamsa", name: "Digamsa Yantra", image: digamsa_yantra },
];

/* ---------------- MAP PICKER (with editable inputs + confirm) ---------------- */
function ClickMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPicker({ initial = null, heritageBg, onLocationConfirm }) {
  // local state for form inputs and marker
  const [place, setPlace] = useState(initial?.place || "");
  const [lat, setLat] = useState(initial?.lat ?? "");
  const [lon, setLon] = useState(initial?.lon ?? "");
  const [markerPos, setMarkerPos] = useState(
    initial?.lat && initial?.lon ? { lat: Number(initial.lat), lng: Number(initial.lon) } : null
  );

  const handleMapClick = (latlng) => {
    setLat(latlng.lat.toFixed(6));
    setLon(latlng.lng.toFixed(6));
    setMarkerPos({ lat: latlng.lat, lng: latlng.lng });
  };

  const confirm = () => {
    if (!lat || !lon) {
      alert("Please select or enter latitude and longitude.");
      return;
    }
    onLocationConfirm({ place: place.trim(), lat: lat.toString(), lon: lon.toString() });
  };

  const center = markerPos ? [markerPos.lat, markerPos.lng] : [20.5937, 78.9629];

  return (
    <section className="location-section" style={{ backgroundImage: `url(${heritageBg})`, padding: 24 }}>
      <h2>Select Location (click map or enter manually)</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 16, marginTop: 12 }}>
        {/* Left: map */}
        <div style={{ minHeight: 420, width: "100%", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.04)" }}>
          <MapContainer center={center} zoom={markerPos ? 8 : 5} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <ClickMarker onMapClick={handleMapClick} />
            {markerPos && <Marker position={[markerPos.lat, markerPos.lng]} />}
          </MapContainer>
        </div>

        {/* Right: form */}
        <div style={{ alignSelf: "start" }}>
          <label style={{ display: "block", marginBottom: 8, color: "#e6e7ea" }}>
            Place name (optional)
            <input
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              placeholder="e.g. Ujjain"
              style={{ display: "block", width: "100%", marginTop: 8, padding: "8px 10px", borderRadius: 8 }}
            />
          </label>

          <label style={{ display: "block", marginBottom: 8, color: "#e6e7ea" }}>
            Latitude
            <input
              value={lat}
              onChange={(e) => setLat(e.target.value)}
              placeholder="e.g. 23.1765"
              style={{ display: "block", width: "100%", marginTop: 8, padding: "8px 10px", borderRadius: 8 }}
            />
          </label>

          <label style={{ display: "block", marginBottom: 8, color: "#e6e7ea" }}>
            Longitude
            <input
              value={lon}
              onChange={(e) => setLon(e.target.value)}
              placeholder="e.g. 78.0081"
              style={{ display: "block", width: "100%", marginTop: 8, padding: "8px 10px", borderRadius: 8 }}
            />
          </label>

          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <button className="primary" onClick={confirm}>Confirm Location</button>
            <button
              onClick={() => {
                setPlace(""); setLat(""); setLon(""); setMarkerPos(null);
              }}
              style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.06)", color: "#e6e7ea", padding: "8px 12px", borderRadius: 8 }}
            >
              Clear
            </button>
          </div>

          <p className="note" style={{ marginTop: 12, color: "#cbd5e1" }}>
            Tip: clicking on the map will auto-fill latitude & longitude. You can still edit them manually before confirming.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- MAIN APP ---------------- */
function App() {
  const [screen, setScreen] = useState("home"); // home | yantra | map | results | about
  const [selectedYantras, setSelectedYantras] = useState([]); // store yantra IDs
  const [location, setLocation] = useState(null);

  // toggle by id
  const toggleYantra = (id) => {
    if (selectedYantras.includes(id)) {
      setSelectedYantras(selectedYantras.filter((x) => x !== id));
    } else {
      setSelectedYantras([...selectedYantras, id]);
    }
  };

  const proceedToMap = () => {
    if (selectedYantras.length === 0) {
      alert("Please select at least one yantra.");
      return;
    }
    setScreen("map");
  };

  // location confirmed from MapPicker
  const handleLocationConfirm = (loc) => {
    // loc = { place, lat, lon }
    setLocation({ place: loc.place || "", lat: loc.lat, lon: loc.lon });
    setScreen("results");
  };

  return (
    <div className={selectedYantras.length > 0 ? "app inner-pages" : "app"}>

      <Header onNavigate={setScreen} />

      {screen === "home" && <Home onStart={() => setScreen("yantra")} />}

      {screen === "yantra" && (
        <MultiYantraSelector
          yantras={YANTRAS}
          selectedYantras={selectedYantras}
          setSelectedYantras={setSelectedYantras}
          toggleYantra={toggleYantra}
          onNext={proceedToMap}
        />
      )}

      {screen === "map" && (
        <MapPicker initial={location} heritageBg={heritageBg} onLocationConfirm={handleLocationConfirm} />
      )}

      {screen === "results" && <Results selectedIds={selectedYantras} location={location} />}

      {screen === "about" && <About />}
    </div>
  );
}

/* ---------------- UI COMPONENTS ---------------- */

function Header({ onNavigate }) {
  return (
    <header className="header">
      <div className="logo">Siddhant</div>
      <nav>
        <button onClick={() => onNavigate("home")}>Home</button>
        <button onClick={() => onNavigate("yantra")}>Yantras</button>
        <button onClick={() => onNavigate("about")}>About</button>
      </nav>
    </header>
  );
}

function Home({ onStart }) {
  return (
    <section className="home" style={{ backgroundImage: `url(${heritageBg})` }}>
      <div className="home-content">
        <h1>Siddhant</h1>
        <p>The solution to scale ancient astronomical instruments anywhere in India.</p>
        <button className="primary" onClick={onStart}>Get Started</button>
      </div>
    </section>
  );
}

/* ---------------- Improved MultiYantraSelector ---------------- */
function MultiYantraSelector({ yantras, selectedYantras, setSelectedYantras, toggleYantra, onNext }) {
  const allIds = yantras.map((y) => y.id);
  const selectedCount = selectedYantras.length;
  const allSelected = selectedCount === yantras.length && yantras.length > 0;

  const selectAll = () => setSelectedYantras(allIds);
  const clearAll = () => setSelectedYantras([]);

  return (
    <section className="yantra-section" style={{ backgroundImage: `url(${heritageBg})` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <div>
          <h2 style={{ marginBottom: 4 }}>Select Yantras</h2>
          <p style={{ marginTop: 0, color: "#d1d5db" }}>You can select one or multiple yantras.</p>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ color: "#e6e7ea", fontSize: 14 }}>
            Selected: <strong>{selectedCount}</strong> / {yantras.length}
          </div>

          <button
            className="primary"
            onClick={selectAll}
            style={{ background: allSelected ? "#f3f4f6" : undefined, color: allSelected ? "#111827" : undefined }}
          >
            {allSelected ? "All Selected" : "Select All"}
          </button>

          <button
            onClick={clearAll}
            style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.06)", color: "#e6e7ea", padding: "8px 12px", borderRadius: 8 }}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="yantra-grid" style={{ marginTop: 16 }}>
        {yantras.map((y) => {
          const active = selectedYantras.includes(y.id);
          return (
            <div
              key={y.id}
              className={`yantra-card ${active ? "selected" : ""}`}
              onClick={() => toggleYantra(y.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") toggleYantra(y.id); }}
              style={{ userSelect: "none" }}
            >
              <img src={y.image} alt={y.name} />
              <h3 style={{ marginTop: 8 }}>{y.name}</h3>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 18, display: "flex", gap: 8 }}>
        <button className="primary" onClick={onNext} disabled={selectedCount === 0}>
          Choose Location →
        </button>

        <button
          onClick={clearAll}
          style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.06)", color: "#e6e7ea", padding: "8px 12px", borderRadius: 8 }}
        >
          Clear Selection
        </button>
      </div>
    </section>
  );
}

function Results({ selectedIds, location }) {
  if (!location) return <section className="results"><h2>Please select location.</h2></section>;

  // map ids back to names
  const selectedList = selectedIds.map((id) => YANTRAS.find((y) => y.id === id)).filter(Boolean);

  return (
    <section className="results" style={{ backgroundImage: `url(${heritageBg})` }}>
      <h2>Generated Dimensions</h2>

      <h3>Selected Yantras:</h3>
      <ul>
        {selectedList.map((y) => (<li key={y.id}>{y.name}</li>))}
      </ul>

      <h3>Location:</h3>
      <p>Place: {location.place || "—"}</p>
      <p>Latitude: {location.lat}</p>
      <p>Longitude: {location.lon}</p>

      <p className="note">*These are sample values. Later you can add AI + formulas.</p>
    </section>
  );
}

function About() {
  return (
    <section className="about" style={{ backgroundImage: `url(${heritageBg})` }}>
      <h2>About Siddhant</h2>
      <p>Siddhant is a heritage-tech solution to reconstruct India's ancient astronomical instruments.</p>
    </section>
  );
}

export default App;
