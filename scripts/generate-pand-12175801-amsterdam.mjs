// Pand 12175801 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175801",
  origin: [121155.49,486099.55],
  groundHeight: 43.927,
  groundSamplePoints: [[-0.692,-1.823],[-0.927,-2.847],[-0.436,-1.882],[-0.671,-2.906]],
  groundNapM: 0.937,
  parts: [
  {
    vertices: [
      [0.639,0.46,2.757],
      [-0.385,0.696,2.757],
      [-0.644,-0.436,2.757],
      [0.378,-0.67,2.757],
      [0.378,-0.67,-0.55],
      [0.639,0.46,-0.55],
      [-0.385,0.696,-0.55],
      [-0.644,-0.436,-0.55],
    ],
    faces: [
      [2,3,1],
      [0,1,3],
      [0,3,4],
      [4,5,0],
      [1,0,5],
      [5,6,1],
      [6,7,2],
      [2,1,6],
      [3,7,4],
      [7,3,2],
      [4,7,6],
      [6,5,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12175801-amsterdam", "Pand 12175801 (Amsterdam)", "Pand 12175801 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
