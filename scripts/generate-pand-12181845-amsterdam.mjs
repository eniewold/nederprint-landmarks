// Pand 12181845 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181845",
  origin: [122163.12,486386.24],
  groundHeight: 44.745,
  groundSamplePoints: [[0.784,-2.619],[-0.62,-3.042],[2.187,-2.196],[1.087,-3.624]],
  groundNapM: 1.755,
  parts: [
  {
    vertices: [
      [-3.21,0.484,-0.55],
      [2.392,2.18,-0.55],
      [3.198,-0.477,-0.55],
      [-2.415,-2.171,-0.55],
      [2.392,2.18,1.332],
      [-3.21,0.484,1.347],
      [3.198,-0.477,1.308],
      [-2.415,-2.171,1.322],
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
await building.save("pand-12181845-amsterdam", "Pand 12181845 (Amsterdam)", "Pand 12181845 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
