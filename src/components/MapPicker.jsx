// ---- Replace existing MapPicker with this upgraded MapPicker ----
import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

/* A small helper that listens to map clicks and informs parent */
function ClickMarker({ onMapClick, position }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return position ? <Marker position={[position.lat, position.lng]} /> : null;
}

/* MapPicker with editable inputs + Confirm button */
function MapPicker({ onLocationConfirm, initial = null, heritageBg }) {
  // local state for inputs
  const [place, setPlace] = useState(initial?.place || "");
  const [lat, setLat] = useState(initial?.lat ?? "");
  const [lon, setLon] = useState(initial?.lon ?? "");
  const [markerPos, setMarkerPos] = useState(
    initial && initial.lat && initial.lon ? { lat: Number(initial.lat), lng: Number(initial.lon) } : null
  );

  // when user clicks map, fill lat/lon and marker
  const handleMapClick = (latlng) => {
    setLat(latlng.lat.toFixed(6));
    setLon(latlng.lng.toFixed(6));
    setMarkerPos({ lat: latlng.lat, lng: latlng.lng });
  };

  // Confirm -> pass back to App
  const confirm = () => {
    if (!lat || !lon) {
      alert("Please select or enter latitude and longitude.");
      return;
    }
    onLocationConfirm({ place: place.trim(), lat: lat.toString(), lon: lon.toString() });
  };

  // map center fallback
  const center = markerPos ? [markerPos.lat, markerPos.lng] : [20.5937, 78.9629];

  return (
    <section
      className="location-section"
      style={{ backgroundImage: `url(${heritageBg})`, padding: 24 }}
    >
      <h2>Select Location (click map or enter manually)</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 16, marginTop: 12 }}>
        {/* Left: map */}
        <div style={{ minHeight: 420, width: "100%", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.04)" }}>
          <MapContainer center={center} zoom={markerPos ? 8 : 5} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <ClickMarker onMapClick={handleMapClick} position={markerPos} />
            {markerPos && <Marker position={[markerPos.lat, markerPos.lng]} />}
          </MapContainer>
        </div>

        {/* Right: input form */}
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
