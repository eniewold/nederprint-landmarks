// Pand 12171362 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012171362",
  origin: [120856.53,488567.67],
  groundHeight: 45.396,
  groundSamplePoints: [[1.506,1.622],[9.084,-5.411],[-6.072,8.655],[2.22,2.391]],
  groundNapM: 2.406,
  parts: [
  {
    vertices: [
      [-15.743,13.434,-0.55],
      [-14.568,14.702,-0.55],
      [15.742,-13.43,-0.55],
      [14.567,-14.698,-0.55],
      [15.742,-13.43,2.143],
      [-14.568,14.702,2.325],
      [14.567,-14.698,2.121],
      [-15.743,13.434,2.303],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,4],
      [4,2,1],
      [2,4,6],
      [6,3,2],
      [6,0,3],
      [0,6,7],
      [7,1,0],
      [1,7,5],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12171362-amsterdam", "Pand 12171362 (Amsterdam)", "Pand 12171362 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
