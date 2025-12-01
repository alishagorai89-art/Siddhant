import { useState } from "react";
import "./App.css";
import heritageBg from "./assets/heritage-bg.png";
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

const YANTRAS = [
  {
    id: "samrat",
    name: "Samrat Yantra",
    description: "A giant sundial used to measure time very accurately.",
    image: "/samrat_yantra.png", // put an image with this name in public/ or change path
  },
  {
    id: "rama",
    name: "Rama Yantra",
    description: "Used to measure the position (altitude and azimuth) of celestial objects.",
    image: "/rama_yantra.png",
  },
  {
    id: "jay",
    name: "Jay Prakash Yantra",
    description: "Used in ancient times to measure the position of celestial bodies and track their motion using shadow projections.",
    image: "/jay_prakash_yantra.png",
  },

  {
    id: "kapala",
    name: "Kapala Yantra",
    description: "Used for measuring specific segments of the horizon and determining directions during observations.",
    image: "/kapala_yantra.png",
  },

  {
    id: "misra",
    name: "Misra Yantra",
    description: "Used to find the exact noon time and compare the local time of different places.",
    image: "/misra_yantra.png",
  },

  {
    id: "chakra",
    name: "Chakra Yantra",
    description: "Used to measure the altitude of the Sun and other celestial bodies.",
    image: "/chakra_yantra.png",
  },
{
    id: "dakshinottara",
    name: "Dakshinottara Bhitti Yantra",
    description: "Used to measure the meridian altitude of celestial bodies to determine local noon and latitude.",
    image: "/dakshinotra_yantra.png",
  },

  {
    id: "dhruva",
    name: "Dhruva-Protha-Chakra Yantra",
    description: "Used to locate the position of the Pole Star and determine true north for accurate astronomical alignment.",
    image: "/dhruva_protha_yantra.png",
  },

  {
    id: "golayantra",
    name: "Golayantra Chakra Yantra",
    description: "Used to demonstrate and study the spherical motion of celestial bodies, especially the Earth–sky model.",
    image: "/gola_yantra.png",
  },

  {
    id: "bhitti",
    name: "Bhitti Yantra",
    description: "Used to measure the Sun’s declination and meridian altitude using a wall-mounted instrument.",
    image: "/bhitti_yantra.png",
  },

  {
    id: "nadi",
    name: "Nadi Valaya Yantra",
    description: "Used to measure time using the Sun’s shadow, functioning like an ancient sundial with two parallel dials.",
    image: "/nadi_yantra.png",
  },

  {
    id: "palaka",
    name: "Palaka Yantra",
    description: "Used to measure the Sun’s altitude by observing the length of its shadow on a flat board.",
    image: "/palaka_yantra.png",
  },

  {
    id: "chaapa",
    name: "Chaapa Yantra",
    description: "Used to measure the angular distance of celestial bodies using a curved scale.",
    image: "/chapa_yantra.png",
  },
  
];

function App() {
  const [screen, setScreen] = useState("home"); // "home" | "yantra" | "location" | "results" | "about"
  const [selectedYantra, setSelectedYantra] = useState(null);
  const [location, setLocation] = useState({ lat: "", lon: "", place: "" });

  const handleYantraSelect = (yantra) => {
    setSelectedYantra(yantra);
    setScreen("location");
  };

  const handleLocationSubmit = (e) => {
    e.preventDefault();
    setScreen("results");
  };

  return (
    <div className="app">
      <Header onNavigate={setScreen} />

      {screen === "home" && <Home onStart={() => setScreen("yantra")} />}

      {screen === "yantra" && (
        <YantraSelector
          yantras={YANTRAS}
          onSelect={handleYantraSelect}
        />
      )}

      {screen === "location" && (
        <LocationForm
          location={location}
          setLocation={setLocation}
          onSubmit={handleLocationSubmit}
          selectedYantra={selectedYantra}
        />
      )}

      {screen === "results" && (
        <Results
          selectedYantra={selectedYantra}
          location={location}
        />
      )}

      {screen === "about" && <About />}
    </div>
  );
}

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
    <section
      className="home"
      style={{
        backgroundImage: `url(${heritageBg})`,
      }}
    >
      <div className="home-content">
        <h1>Siddhant</h1>
        <p>
          The Solution to Scale Ancient Science&apos;s ancient astronomical
          instruments anywhere in the country.
        </p>
        <button className="primary" onClick={onStart}>
          Get Started
        </button>
      </div>
    </section>
  );
}



function YantraSelector({ yantras, onSelect }) {
  return (
    <section className="yantra-section">
      <h2>Select a Yantra</h2>
      <p>Choose an astronomical instrument you want to reconstruct.</p>
      <div className="yantra-grid">
        {yantras.map((yantra) => (
          <div
            key={yantra.id}
            className="yantra-card"
            onClick={() => onSelect(yantra)}
          >
            <img src={yantra.image} alt={yantra.name} />
            <h3>{yantra.name}</h3>
            <p>{yantra.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function LocationForm({ location, setLocation, onSubmit, selectedYantra }) {
  const handleChange = (e) => {
    setLocation({
      ...location,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="location-section">
      <h2>Enter Location</h2>
      {selectedYantra && (
        <p>
          You are configuring: <strong>{selectedYantra.name}</strong>
        </p>
      )}
      <form onSubmit={onSubmit} className="location-form">
        <label>
          Place name (optional)
          <input
            type="text"
            name="place"
            value={location.place}
            onChange={handleChange}
            placeholder="Jaipur, New Delhi, Ujjain..."
          />
        </label>
        <label>
          Latitude
          <input
            type="text"
            name="lat"
            value={location.lat}
            onChange={handleChange}
            placeholder="e.g. 26.9124"
            required
          />
        </label>
        <label>
          Longitude
          <input
            type="text"
            name="lon"
            value={location.lon}
            onChange={handleChange}
            placeholder="e.g. 75.7873"
            required
          />
        </label>
        <button className="primary" type="submit">
          Generate Dimensions
        </button>
      </form>
    </section>
  );
}

function Results({ selectedYantra, location }) {
  if (!selectedYantra) {
    return (
      <section className="results">
        <h2>No Yantra Selected</h2>
        <p>Please go back and choose a yantra.</p>
      </section>
    );
  }

  // For now, mock data. Later, you can replace with real API call.
  return (
    <section className="results">
      <h2>Estimated Dimensions</h2>
      <p>
        Instrument: <strong>{selectedYantra.name}</strong>
      </p>
      <p>
        Location:{" "}
        <strong>
          {location.place || "Custom"} ({location.lat}, {location.lon})
        </strong>
      </p>

      <table>
        <thead>
          <tr>
            <th>Parameter</th>
            <th>Value (example)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Base Radius</td>
            <td>12.5 m</td>
          </tr>
          <tr>
            <td>Gnomon Height</td>
            <td>27.3 m</td>
          </tr>
          <tr>
            <td>Inclination Angle</td>
            <td>27° (≈ local latitude)</td>
          </tr>
        </tbody>
      </table>

      <p className="note">
        *These are sample values for demo. The full system will use astronomy
        formulas and AI models to compute precise dimensions.
      </p>
    </section>
  );
}

function About() {
  return (
    <section className="about">
      <h2>About Siddhant</h2>
      <p>
        Siddhant is a heritage+tech solution to digitally reconstruct
        India&apos;s ancient observational astronomy instruments like Samrat
        Yantra, Rama Yantra and more. It combines traditional Sanskrit
        formulations with modern computation to generate geo-calibrated,
        construction-ready dimensions for any location in India.
      </p>
      <p>
        The goal is to support cultural preservation, education, tourism and
        scientific exploration through a simple, accessible web interface.
      </p>
    </section>
  );
}

export default App;
