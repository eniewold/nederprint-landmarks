// Pand 12181704 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181704",
  origin: [122429.86,486091.9],
  groundHeight: 43.209,
  groundSamplePoints: [[0.695,-2.088],[1.288,-1.891],[0.102,-2.285],[1.026,-3.085]],
  groundNapM: 0.219,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.4978,0.4323,2.3279],
      [-0.9616,-1.1915,1.574],
      [1.4108,-0.4022,1.5395],
      [1.4108,-0.4022,-0.55],
      [-0.9616,-1.1915,-0.55],
      [-1.4978,0.4323,-0.55],
      [0.8746,1.2216,2.2934],
      [0.8746,1.2216,-0.55],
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
await building.save("pand-12181704-amsterdam", "Pand 12181704 (Amsterdam)", "Pand 12181704 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
