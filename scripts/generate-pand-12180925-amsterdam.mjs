// Pand 12180925 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180925",
  origin: [122498.74,486030.37],
  groundHeight: 44.316,
  groundSamplePoints: [[-0.691,2.079],[-1.939,1.665],[0.557,2.493],[-1.022,3.075]],
  groundNapM: 1.326,
  parts: [
  {
    vertices: [
      [2.227,1.629,-0.55],
      [2.756,0.039,-0.55],
      [-2.236,-1.619,-0.55],
      [-2.764,-0.027,-0.55],
      [2.756,0.039,1.328],
      [2.227,1.629,2.055],
      [-2.236,-1.619,1.329],
      [-2.764,-0.027,2.058],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180925-amsterdam", "Pand 12180925 (Amsterdam)", "Pand 12180925 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
