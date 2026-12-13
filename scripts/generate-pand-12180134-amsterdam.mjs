// Pand 12180134 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180134",
  origin: [121503.7,486330.29],
  groundHeight: 43.689,
  groundSamplePoints: [[-0.652,-2.167],[-1.603,-1.962],[0.299,-2.372],[-0.873,-3.193]],
  groundNapM: 0.699,
  parts: [
  {
    vertices: [
      [-2.192,0.785,-0.55],
      [2.079,0.943,-0.55],
      [1.535,-1.245,-0.55],
      [-2.27,-0.425,-0.55],
      [-2.103,0.264,-0.55],
      [-2.288,0.305,-0.55],
      [2.079,0.943,2.377],
      [-2.192,0.785,2.432],
      [-2.288,0.305,2.394],
      [-2.103,0.264,2.387],
      [-2.27,-0.425,2.332],
      [1.535,-1.245,2.201],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [9,5,4],
      [5,9,8],
      [10,4,3],
      [4,10,9],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180134-amsterdam", "Pand 12180134 (Amsterdam)", "Pand 12180134 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
