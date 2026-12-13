// Pand 12172649 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012172649",
  origin: [120751.79,488523.76],
  groundHeight: 44.077,
  groundSamplePoints: [[1.547,1.702],[1.198,2.019],[1.896,1.385],[2.252,2.48]],
  groundNapM: 1.087,
  parts: [
  {
    vertices: [
      [-0.056,1.338,-0.55],
      [1.34,0.073,-0.55],
      [0.064,-1.336,-0.55],
      [-1.334,-0.069,-0.55],
      [1.34,0.073,2.256],
      [-0.056,1.338,2.251],
      [0.064,-1.336,2.36],
      [-1.334,-0.069,2.356],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12172649-amsterdam", "Pand 12172649 (Amsterdam)", "Pand 12172649 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
