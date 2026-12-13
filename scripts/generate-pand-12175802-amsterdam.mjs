// Pand 12175802 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175802",
  origin: [121154.46,486099.78],
  groundHeight: 43.927,
  groundSamplePoints: [[-0.685,-1.819],[-0.92,-2.842],[-0.429,-1.877],[-0.664,-2.901]],
  groundNapM: 0.937,
  parts: [
  {
    vertices: [
      [-0.378,0.699,-0.55],
      [0.645,0.465,-0.55],
      [0.386,-0.666,-0.55],
      [-0.639,-0.432,-0.55],
      [0.645,0.465,2.58],
      [-0.378,0.699,2.59],
      [0.386,-0.666,2.546],
      [-0.639,-0.432,2.556],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12175802-amsterdam", "Pand 12175802 (Amsterdam)", "Pand 12175802 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
