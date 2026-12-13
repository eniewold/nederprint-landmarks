// Pand 12169534 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012169534",
  origin: [120749.0,488526.29],
  groundHeight: 44.056,
  groundSamplePoints: [[1.542,1.705],[1.192,2.021],[1.891,1.389],[2.246,2.484]],
  groundNapM: 1.066,
  parts: [
  {
    vertices: [
      [-0.062,1.341,-0.55],
      [1.336,0.075,-0.55],
      [0.06,-1.334,-0.55],
      [-1.338,-0.068,-0.55],
      [1.336,0.075,2.207],
      [-0.062,1.341,2.261],
      [0.06,-1.334,2.447],
      [-1.338,-0.068,2.501],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12169534-amsterdam", "Pand 12169534 (Amsterdam)", "Pand 12169534 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
