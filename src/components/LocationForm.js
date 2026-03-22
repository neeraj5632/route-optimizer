import React, { useState } from "react";

function LocationForm({ addLocation }) {
  const [name, setName] = useState("");
  const [distance, setDistance] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addLocation(name, distance);

    setName("");
    setDistance("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Location name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Distance (km)"
        value={distance}
        onChange={(e) => setDistance(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default LocationForm;
