// Pand 12179204 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012179204",
  origin: [121353.74,486071.95],
  groundHeight: 44.258,
  groundSamplePoints: [[0.547,2.455],[-0.473,2.682],[1.567,2.228],[0.775,3.48]],
  groundNapM: 1.268,
  parts: [
  {
    vertices: [
      [-1.787,1.604,-0.55],
      [2.293,0.696,-0.55],
      [1.785,-1.585,-0.55],
      [-2.294,-0.677,-0.55],
      [2.293,0.696,2.371],
      [-1.787,1.604,2.385],
      [1.785,-1.585,2.191],
      [-2.294,-0.677,2.205],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12179204-amsterdam", "Pand 12179204 (Amsterdam)", "Pand 12179204 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
