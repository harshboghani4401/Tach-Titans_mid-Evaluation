import React, { useState, useEffect } from "react";
import MapView from "./components/MapView";
import Visualization from "./components/Visualization";

function App() {
  const [sites, setSites] = useState({ features: [] });

  useEffect(() => {
    // fetch mock sites
    setSites({
      features: [
        { properties: { id: "A", score: 0.7 } },
        { properties: { id: "B", score: 0.5 } },
        { properties: { id: "C", score: 0.9 } }
      ]
    });
  }, []);

  return (
    <div>
      <h1>Hydrogen Site Selector</h1>
      <MapView />
      <Visualization sites={sites.features} />
    </div>
  );
}

export default App;
