// Pand 12181026 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181026",
  origin: [122441.45,486457.75],
  groundHeight: 43.556,
  groundSamplePoints: [[1.316,3.276],[3.749,1.824],[-1.116,4.729],[1.855,4.178]],
  groundNapM: 0.566,
  parts: [
  {
    vertices: [
      [5.489,-0.774,-0.55],
      [2.957,-5.014,-0.55],
      [-1.793,-2.177,-0.55],
      [-0.973,-0.802,-0.55],
      [-5.952,2.171,-0.55],
      [-4.24,5.038,-0.55],
      [2.957,-5.014,2.098],
      [5.489,-0.774,2.092],
      [-5.952,2.171,2.027],
      [-0.973,-0.802,2.062],
      [-4.24,5.038,2.024],
      [-1.793,-2.177,2.064],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,4,3],
      [3,9,8],
      [10,5,4],
      [4,8,10],
      [5,10,0],
      [7,0,10],
      [9,3,2],
      [2,11,9],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181026-amsterdam", "Pand 12181026 (Amsterdam)", "Pand 12181026 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
