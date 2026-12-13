// Pand 12168250 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012168250",
  origin: [121445.59,486051.4],
  groundHeight: 43.739,
  groundSamplePoints: [[0.738,3.22],[2.276,2.866],[-0.8,3.574],[0.974,4.243]],
  groundNapM: 0.749,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-3.5578,-1.1769,2.3674],
      [2.595,-2.5944,2.3679],
      [3.4715,1.2046,2.3653],
      [3.4715,1.2046,-0.55],
      [2.595,-2.5944,-0.55],
      [-3.5578,-1.1769,-0.55],
      [-2.6814,2.6221,2.3648],
      [-2.6814,2.6221,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12168250-amsterdam", "Pand 12168250 (Amsterdam)", "Pand 12168250 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
