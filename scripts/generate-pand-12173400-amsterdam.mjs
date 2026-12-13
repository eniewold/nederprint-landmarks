// Pand 12173400 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173400",
  origin: [120808.7,487890.59],
  groundHeight: 43.843,
  groundSamplePoints: [[-0.232,2.185],[-0.551,3.185],[-0.649,2.052],[-0.968,3.052]],
  groundNapM: 0.853,
  parts: [
  {
    vertices: [
      [-1.073,0.508,-0.55],
      [0.595,1.037,-0.55],
      [1.08,-0.487,-0.55],
      [-0.588,-1.018,-0.55],
      [0.595,1.037,2.427],
      [-1.073,0.508,2.394],
      [1.08,-0.487,2.421],
      [-0.588,-1.018,2.388],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12173400-amsterdam", "Pand 12173400 (Amsterdam)", "Pand 12173400 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
