// Pand 12168036 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012168036",
  origin: [121164.79,488951.06],
  groundHeight: 43.966,
  groundSamplePoints: [[-2.215,0.219],[-2.446,-2.165],[-1.984,2.602],[-3.26,0.32]],
  groundNapM: 0.976,
  parts: [
  {
    vertices: [
      [-1.334,-4.676,-0.55],
      [-0.41,4.859,-0.55],
      [1.334,4.691,-0.55],
      [0.41,-4.844,-0.55],
      [-0.41,4.859,1.364],
      [-1.334,-4.676,1.367],
      [1.334,4.691,1.196],
      [0.41,-4.844,1.198],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12168036-amsterdam", "Pand 12168036 (Amsterdam)", "Pand 12168036 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
