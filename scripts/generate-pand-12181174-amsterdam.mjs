// Pand 12181174 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181174",
  origin: [122483.13,486159.94],
  groundHeight: 43.436,
  groundSamplePoints: [[-2.355,-0.754],[-1.717,-2.73],[-2.993,1.221],[-2.716,-3.052]],
  groundNapM: 0.446,
  parts: [
  {
    vertices: [
      [2.357,-3.591,-0.55],
      [0.202,-4.288,-0.55],
      [-2.35,3.614,-0.55],
      [-0.214,4.303,-0.55],
      [0.202,-4.288,2.308],
      [2.357,-3.591,2.094],
      [-0.214,4.303,2.1],
      [-2.35,3.614,2.313],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181174-amsterdam", "Pand 12181174 (Amsterdam)", "Pand 12181174 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
