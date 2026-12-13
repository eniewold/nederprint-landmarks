// Pand 12181122 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181122",
  origin: [122382.63,486886.56],
  groundHeight: 45.025,
  groundSamplePoints: [[-1.458,2.28],[-0.196,3.089],[-2.72,1.471],[-2.025,3.164]],
  groundNapM: 2.035,
  parts: [
  {
    vertices: [
      [-1.79,-2.745,-0.55],
      [-3.253,-0.461,-0.55],
      [1.796,2.776,-0.55],
      [3.26,0.493,-0.55],
      [-3.253,-0.461,2.381],
      [-1.79,-2.745,2.314],
      [3.26,0.493,2.299],
      [1.796,2.776,2.366],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [6,0,3],
      [0,6,5],
      [1,4,7],
      [7,2,1],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181122-amsterdam", "Pand 12181122 (Amsterdam)", "Pand 12181122 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
