// Pand 12181837 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181837",
  origin: [122167.95,486312.33],
  groundHeight: 44.049,
  groundSamplePoints: [[-0.81,2.956],[-1.849,2.667],[0.229,3.245],[-1.091,3.968]],
  groundNapM: 1.059,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [2.3907,-0.5926,1.7478],
      [1.584,2.2434,2.0335],
      [-2.5705,1.0904,1.8795],
      [-2.5705,1.0904,-0.55],
      [1.584,2.2434,-0.55],
      [2.3907,-0.5926,-0.55],
      [2.1001,-0.6791,1.7291],
      [2.1001,-0.6791,-0.55],
      [-1.6102,-2.2488,1.533],
      [2.2345,-1.1533,1.6782],
      [2.2345,-1.1533,-0.55],
      [-1.6102,-2.2488,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [2,8,9],
      [10,11,3],
      [6,2,9],
      [10,3,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [7,5,6],
      [6,5,0],
      [3,11,2],
      [2,11,8],
      [11,10,8],
      [8,10,9],
      [10,7,9],
      [9,7,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181837-amsterdam", "Pand 12181837 (Amsterdam)", "Pand 12181837 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
