// Pand 12182146 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182146",
  origin: [122085.68,487273.16],
  groundHeight: 44.887,
  groundSamplePoints: [[1.807,-1.589],[2.177,-1.169],[1.438,-2.01],[2.596,-2.282]],
  groundNapM: 1.897,
  parts: [
  {
    vertices: [
      [-1.306,-0.346,-0.55],
      [-0.885,0.304,-0.55],
      [-1.027,0.426,-0.55],
      [-0.053,1.534,-0.55],
      [1.531,0.142,-0.55],
      [0.054,-1.541,-0.55],
      [0.054,-1.541,2.128],
      [1.531,0.142,2.146],
      [-0.053,1.534,2.247],
      [-1.027,0.426,2.235],
      [-0.885,0.304,2.226],
      [-1.306,-0.346,2.215],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [10,2,1],
      [2,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12182146-amsterdam", "Pand 12182146 (Amsterdam)", "Pand 12182146 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
