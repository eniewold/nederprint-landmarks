// Pand 12174048 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012174048",
  origin: [120498.88,487788.04],
  groundHeight: 44.04,
  groundSamplePoints: [[-0.921,2.701],[-0.448,2.863],[-1.394,2.54],[-1.26,3.695]],
  groundNapM: 1.05,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.9859,-0.3239,2.4105],
      [1.0215,-0.0048,2.4432],
      [0.4174,1.7589,2.326],
      [0.4174,1.7589,-0.55],
      [1.0215,-0.0048,-0.55],
      [-0.9859,-0.3239,-0.55],
      [-1.4731,1.1164,2.316],
      [-1.4731,1.1164,-0.55],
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
await building.save("pand-12174048-amsterdam", "Pand 12174048 (Amsterdam)", "Pand 12174048 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
