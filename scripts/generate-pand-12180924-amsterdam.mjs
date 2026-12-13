// Pand 12180924 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180924",
  origin: [122498.85,486027.02],
  groundHeight: 44.042,
  groundSamplePoints: [[-3.645,-1.207],[-3.27,-2.333],[-4.019,-0.08],[-4.641,-1.538]],
  groundNapM: 1.052,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.6644,-3.0271,2.3948],
      [3.0675,-1.4513,2.0312],
      [1.568,3.054,1.769],
      [1.568,3.054,-0.55],
      [3.0675,-1.4513,-0.55],
      [-1.6644,-3.0271,-0.55],
      [-3.1543,1.4782,2.1422],
      [-3.1543,1.4782,-0.55],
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
await building.save("pand-12180924-amsterdam", "Pand 12180924 (Amsterdam)", "Pand 12180924 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
