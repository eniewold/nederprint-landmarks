// Pand 12182016 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182016",
  origin: [122180.53,486165.54],
  groundHeight: 44.105,
  groundSamplePoints: [[-2.269,-0.677],[-2.062,-1.393],[-2.475,0.039],[-3.278,-0.968]],
  groundNapM: 1.115,
  parts: [
  {
    vertices: [
      [-1.386,1.132,-0.55],
      [0.558,1.726,-0.55],
      [1.395,-1.118,-0.55],
      [-0.561,-1.733,-0.55],
      [0.558,1.726,2.325],
      [-1.386,1.132,2.27],
      [1.395,-1.118,2.391],
      [-0.561,-1.733,2.336],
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
await building.save("pand-12182016-amsterdam", "Pand 12182016 (Amsterdam)", "Pand 12182016 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
