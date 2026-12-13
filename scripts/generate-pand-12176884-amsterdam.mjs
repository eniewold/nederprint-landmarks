// Pand 12176884 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176884",
  origin: [120747.6,488527.56],
  groundHeight: 44.02,
  groundSamplePoints: [[1.544,1.701],[1.894,1.384],[1.195,2.017],[2.249,2.479]],
  groundNapM: 1.03,
  parts: [
  {
    vertices: [
      [-0.061,1.336,-0.55],
      [1.337,0.071,-0.55],
      [0.061,-1.338,-0.55],
      [-1.337,-0.07,-0.55],
      [1.337,0.071,2.29],
      [-0.061,1.336,2.303],
      [0.061,-1.338,2.475],
      [-1.337,-0.07,2.489],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12176884-amsterdam", "Pand 12176884 (Amsterdam)", "Pand 12176884 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
