// Pand 12180985 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180985",
  origin: [122955.17,487117.89],
  groundHeight: 45.179,
  groundSamplePoints: [[-1.94,3.783],[-3.157,3.166],[-0.723,4.401],[-2.415,4.72]],
  groundNapM: 2.189,
  parts: [
  {
    vertices: [
      [3.761,-1.327,-0.55],
      [-1.105,-3.801,-0.55],
      [-3.762,1.354,-0.55],
      [1.106,3.826,-0.55],
      [-1.105,-3.801,1.35],
      [3.761,-1.327,1.351],
      [1.106,3.826,1.355],
      [-3.762,1.354,1.354],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180985-amsterdam", "Pand 12180985 (Amsterdam)", "Pand 12180985 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
