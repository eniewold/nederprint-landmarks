// Pand 12247432 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012247432",
  origin: [122469.99,486307.16],
  groundHeight: 44.052,
  groundSamplePoints: [[0.77,-2.61],[1.972,-2.253],[-0.432,-2.968],[1.069,-3.617]],
  groundNapM: 1.062,
  parts: [
  {
    vertices: [
      [-2.796,0.611,-0.55],
      [2.012,2.04,-0.55],
      [2.786,-0.6,-0.55],
      [-2.022,-2.029,-0.55],
      [2.012,2.04,2.403],
      [-2.796,0.611,2.34],
      [2.786,-0.6,2.386],
      [-2.022,-2.029,2.323],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12247432-amsterdam", "Pand 12247432 (Amsterdam)", "Pand 12247432 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
