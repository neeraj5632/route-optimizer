import React, { useState } from "react";
import "./App.css";

import LocationForm from "./components/LocationForm";
import LocationList from "./components/LocationList";

function App() {
  const [locations, setLocations] = useState([]);

  // add location
  const addLocation = (name, distance) => {
    if (!name || !distance) return;

    const newLoc = {
      id: Date.now(),
      name,
      distance: Number(distance),
    };

    setLocations([...locations, newLoc]);
  };

  // optimize (simple sorting)
  const optimizeRoute = () => {
    const sorted = [...locations].sort((a, b) => a.distance - b.distance);
    setLocations(sorted);
  };

  // delete location
  const deleteLocation = (id) => {
    const updated = locations.filter((loc) => loc.id !== id);
    setLocations(updated);
  };

  return (
    <div className="container">
      <h2>Delivery Route Optimizer</h2>

      <LocationForm addLocation={addLocation} />

      <button onClick={optimizeRoute}>Optimize Route</button>

      <LocationList locations={locations} deleteLocation={deleteLocation} />
    </div>
  );
}

export default App;
