// Pand 12173398 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173398",
  origin: [120809.67,487887.54],
  groundHeight: 43.902,
  groundSamplePoints: [[-0.231,2.186],[-0.55,3.186],[-0.648,2.053],[-0.967,3.053]],
  groundNapM: 0.912,
  parts: [
  {
    vertices: [
      [-1.072,0.509,-0.55],
      [0.596,1.039,-0.55],
      [1.081,-0.486,-0.55],
      [-0.586,-1.017,-0.55],
      [0.596,1.039,11.287],
      [-1.072,0.509,11.302],
      [1.081,-0.486,11.308],
      [-0.586,-1.017,11.323],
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
await building.save("pand-12173398-amsterdam", "Pand 12173398 (Amsterdam)", "Pand 12173398 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
