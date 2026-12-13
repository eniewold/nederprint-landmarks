// Pand 12571981 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012571981",
  origin: [120518.44,487451.68],
  groundHeight: 43.721,
  groundSamplePoints: [[0.713,-1.929],[1.578,-1.608],[-0.152,-2.249],[1.078,-2.913]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [-1.482,-1.314,-0.55],
      [-1.972,0.008,-0.55],
      [1.488,1.291,-0.55],
      [1.977,-0.032,-0.55],
      [-1.482,-1.314,2.18],
      [1.977,-0.032,2.177],
      [1.488,1.291,1.321],
      [-1.972,0.008,1.322],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,6],
      [6,2,1],
      [7,1,0],
      [0,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12571981-amsterdam", "Pand 12571981 (Amsterdam)", "Pand 12571981 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
