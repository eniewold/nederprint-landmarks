// Pand 12179948 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012179948",
  origin: [121506.14,486155.23],
  groundHeight: 44.368,
  groundSamplePoints: [[0.456,1.979],[1.048,1.844],[-0.136,2.115],[0.69,3.003]],
  groundNapM: 1.378,
  parts: [
  {
    vertices: [
      [-1.029,0.946,-0.55],
      [1.338,0.404,-0.55],
      [1.033,-0.927,-0.55],
      [-1.335,-0.385,-0.55],
      [1.338,0.404,2.162],
      [-1.029,0.946,2.157],
      [1.033,-0.927,2.188],
      [-1.335,-0.385,2.184],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12179948-amsterdam", "Pand 12179948 (Amsterdam)", "Pand 12179948 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
