// Pand 12253071 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012253071",
  origin: [121590.2,485874.96],
  groundHeight: 44.316,
  groundSamplePoints: [[2.225,0.102],[2.193,0.802],[2.256,-0.597],[3.274,0.149]],
  groundNapM: 1.326,
  parts: [
  {
    vertices: [
      [-0.819,-1.434,-0.55],
      [-0.945,1.364,-0.55],
      [0.814,1.442,-0.55],
      [0.939,-1.355,-0.55],
      [-0.819,-1.434,1.37],
      [0.939,-1.355,2.017],
      [0.814,1.442,2.045],
      [-0.945,1.364,2.028],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12253071-amsterdam", "Pand 12253071 (Amsterdam)", "Pand 12253071 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
