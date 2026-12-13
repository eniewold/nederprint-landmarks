// Pand 12180489 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180489",
  origin: [122644.35,486526.77],
  groundHeight: 43.755,
  groundSamplePoints: [[1.472,2.571],[2.486,1.99],[0.458,3.153],[1.995,3.482]],
  groundNapM: 0.765,
  parts: [
  {
    vertices: [
      [-1.23,2.563,-0.55],
      [2.827,0.236,-0.55],
      [1.222,-2.56,-0.55],
      [-2.836,-0.222,-0.55],
      [2.827,0.236,2.29],
      [-1.23,2.563,2.028],
      [1.222,-2.56,2.224],
      [-2.836,-0.222,1.356],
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
await building.save("pand-12180489-amsterdam", "Pand 12180489 (Amsterdam)", "Pand 12180489 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
