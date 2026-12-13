// Pand 12180593 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180593",
  origin: [123168.22,487427.74],
  groundHeight: 45.05,
  groundSamplePoints: [[1.882,1.93],[0.934,2.856],[2.831,1.005],[2.616,2.682]],
  groundNapM: 2.06,
  parts: [
  {
    vertices: [
      [2.837,-0.878,-0.55],
      [0.95,-2.81,-0.55],
      [-2.843,0.892,-0.55],
      [-0.956,2.824,-0.55],
      [0.95,-2.81,2.285],
      [2.837,-0.878,2.267],
      [-0.956,2.824,2.278],
      [-2.843,0.892,2.297],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180593-amsterdam", "Pand 12180593 (Amsterdam)", "Pand 12180593 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
