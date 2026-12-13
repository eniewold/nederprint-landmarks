// Pand 12180493 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180493",
  origin: [122643.98,486494.01],
  groundHeight: 43.6,
  groundSamplePoints: [[2.295,-1.317],[2.566,-0.846],[2.024,-1.787],[3.205,-1.841]],
  groundNapM: 0.61,
  parts: [
  {
    vertices: [
      [-0.58,1.59,-0.55],
      [1.665,0.296,-0.55],
      [0.581,-1.585,-0.55],
      [-1.664,-0.293,-0.55],
      [1.665,0.296,2.185],
      [-0.58,1.59,2.231],
      [0.581,-1.585,2.073],
      [-1.664,-0.293,2.119],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180493-amsterdam", "Pand 12180493 (Amsterdam)", "Pand 12180493 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
