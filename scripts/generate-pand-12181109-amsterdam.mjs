// Pand 12181109 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181109",
  origin: [122386.98,486885.91],
  groundHeight: 43.615,
  groundSamplePoints: [[2.205,-1.94],[2.914,-1.191],[1.497,-2.689],[2.968,-2.662]],
  groundNapM: 0.625,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [2.5959,0.49,1.5219],
      [0.6764,2.3112,1.7153],
      [-2.899,0.0129,2.4335],
      [-2.899,0.0129,-0.55],
      [0.6764,2.3112,-0.55],
      [2.5959,0.49,-0.55],
      [-0.2348,-2.5032,2.1713],
      [-0.2348,-2.5032,-0.55],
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
await building.save("pand-12181109-amsterdam", "Pand 12181109 (Amsterdam)", "Pand 12181109 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
