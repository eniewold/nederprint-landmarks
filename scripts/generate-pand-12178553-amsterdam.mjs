// Pand 12178553 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012178553",
  origin: [121605.29,486045.03],
  groundHeight: 43.466,
  groundSamplePoints: [[-0.797,2.749],[-0.155,2.924],[-1.44,2.575],[-1.072,3.763]],
  groundNapM: 0.476,
  parts: [
  {
    vertices: [
      [-0.887,-1.819,-0.55],
      [-1.728,1.099,-0.55],
      [0.842,1.796,-0.55],
      [1.791,-1.025,-0.55],
      [-0.887,-1.819,1.323],
      [1.791,-1.025,2.203],
      [0.842,1.796,2.496],
      [-1.728,1.099,2.185],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12178553-amsterdam", "Pand 12178553 (Amsterdam)", "Pand 12178553 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
