import React from "react";

function LocationList({ locations, deleteLocation }) {
  if (locations.length === 0) {
    return <p>No locations added</p>;
  }

  return (
    <ul>
      {locations.map((loc) => (
        <li key={loc.id}>
          {loc.name} - {loc.distance} km
          <button onClick={() => deleteLocation(loc.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default LocationList;
