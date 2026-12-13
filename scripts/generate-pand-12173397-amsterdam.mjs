// Pand 12173397 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173397",
  origin: [120810.16,487886.02],
  groundHeight: 43.939,
  groundSamplePoints: [[-0.236,2.181],[-0.555,3.181],[-0.654,2.048],[-0.972,3.048]],
  groundNapM: 0.949,
  parts: [
  {
    vertices: [
      [-1.076,0.503,-0.55],
      [0.591,1.034,-0.55],
      [1.077,-0.489,-0.55],
      [-0.591,-1.02,-0.55],
      [0.591,1.034,11.264],
      [-1.076,0.503,11.29],
      [1.077,-0.489,11.272],
      [-0.591,-1.02,11.298],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12173397-amsterdam", "Pand 12173397 (Amsterdam)", "Pand 12173397 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
