// Pand 100091740 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100100091740",
  origin: [120498.85,487223.92],
  groundHeight: 43.999,
  groundSamplePoints: [[-0.895,2.176],[-1.588,1.891],[-0.201,2.461],[-1.294,3.147]],
  groundNapM: 1.009,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.725,-0.3392,2.3963],
      [0.9633,1.5113,2.3967],
      [-1.8071,0.3687,2.3974],
      [-1.8071,0.3687,-0.55],
      [0.9633,1.5113,-0.55],
      [1.725,-0.3392,-0.55],
      [-1.0507,-1.4818,2.3971],
      [-1.0507,-1.4818,-0.55],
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
await building.save("pand-100091740-amsterdam", "Pand 100091740 (Amsterdam)", "Pand 100091740 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
