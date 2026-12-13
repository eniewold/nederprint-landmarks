// Pand 12170548 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012170548",
  origin: [122651.26,486528.89],
  groundHeight: 43.749,
  groundSamplePoints: [[-3.428,1.968],[-2.517,3.557],[-4.34,0.378],[-4.339,2.49]],
  groundNapM: 0.759,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.4763,4.4833,2.1945],
      [-3.3785,-0.5664,2.2353],
      [-2.5868,-1.1548,2.2403],
      [-2.5868,-1.1548,-0.55],
      [-3.3785,-0.5664,-0.55],
      [-0.4763,4.4833,-0.55],
      [0.3721,-4.4549,2.2569],
      [0.3721,-4.4549,-0.55],
      [-3.3508,-2.3168,2.2485],
      [-3.3508,-2.3168,-0.55],
      [4.0282,1.901,2.1983],
      [4.0282,1.901,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [2,8,6],
      [7,9,3],
      [6,10,0],
      [5,11,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,9,2],
      [2,9,8],
      [9,7,8],
      [8,7,6],
      [7,11,6],
      [6,11,10],
      [11,5,10],
      [10,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12170548-amsterdam", "Pand 12170548 (Amsterdam)", "Pand 12170548 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
