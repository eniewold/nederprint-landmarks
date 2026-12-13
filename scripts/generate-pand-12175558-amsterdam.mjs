// Pand 12175558 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175558",
  origin: [121190.5,486584.95],
  groundHeight: 44.101,
  groundSamplePoints: [[3.032,-1.319],[3.428,0.401],[2.636,-3.038],[4.055,-1.554]],
  groundNapM: 1.111,
  parts: [
  {
    vertices: [
      [0.926,-4.449,-0.55],
      [-3.4,-0.405,-0.55],
      [0.77,4.056,-0.55],
      [2.51,2.429,-0.55],
      [-3.4,-0.405,2.368],
      [0.926,-4.449,2.378],
      [2.51,2.429,2.396],
      [0.77,4.056,2.392],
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
await building.save("pand-12175558-amsterdam", "Pand 12175558 (Amsterdam)", "Pand 12175558 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
