// Pand 12172653 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012172653",
  origin: [120753.19,488522.49],
  groundHeight: 44.051,
  groundSamplePoints: [[1.543,1.707],[1.893,1.39],[1.194,2.023],[2.248,2.485]],
  groundNapM: 1.061,
  parts: [
  {
    vertices: [
      [0.06,-1.333,-0.55],
      [-1.337,-0.066,-0.55],
      [-0.061,1.343,-0.55],
      [1.336,0.076,-0.55],
      [-1.337,-0.066,2.393],
      [0.06,-1.333,2.395],
      [1.336,0.076,2.261],
      [-0.061,1.343,2.259],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12172653-amsterdam", "Pand 12172653 (Amsterdam)", "Pand 12172653 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
