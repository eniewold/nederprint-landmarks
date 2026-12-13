// Pand 12175903 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175903",
  origin: [121148.42,486101.17],
  groundHeight: 43.934,
  groundSamplePoints: [[-0.689,-1.82],[-0.924,-2.844],[-0.433,-1.879],[-0.668,-2.903]],
  groundNapM: 0.944,
  parts: [
  {
    vertices: [
      [0.642,0.463,-0.55],
      [0.381,-0.668,-0.55],
      [-0.642,-0.432,-0.55],
      [-0.381,0.698,-0.55],
      [0.381,-0.668,2.758],
      [0.642,0.463,2.427],
      [-0.381,0.698,2.365],
      [-0.642,-0.432,2.697],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12175903-amsterdam", "Pand 12175903 (Amsterdam)", "Pand 12175903 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
