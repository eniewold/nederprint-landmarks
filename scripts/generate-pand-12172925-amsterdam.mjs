// Pand 12172925 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012172925",
  origin: [120814.18,487701.33],
  groundHeight: 43.902,
  groundSamplePoints: [[1.177,2.036],[2.367,1.35],[-0.013,2.723],[1.702,2.946]],
  groundNapM: 0.912,
  parts: [
  {
    vertices: [
      [-2.876,0.514,-0.55],
      [-1.876,2.247,-0.55],
      [2.884,-0.499,-0.55],
      [1.884,-2.234,-0.55],
      [1.884,-2.234,2.355],
      [-1.876,2.247,2.351],
      [-2.876,0.514,2.362],
      [2.884,-0.499,2.345],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [0,6,5],
      [1,5,7],
      [7,2,1],
      [4,0,3],
      [0,4,6],
      [2,7,3],
      [4,3,7],
      [5,6,7],
      [4,7,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12172925-amsterdam", "Pand 12172925 (Amsterdam)", "Pand 12172925 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
