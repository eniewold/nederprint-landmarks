// Pand 12169309 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012169309",
  origin: [120749.53,488342.87],
  groundHeight: 43.467,
  groundSamplePoints: [[-0.583,2.527],[-1.937,2.213],[0.771,2.84],[-0.82,3.55]],
  groundNapM: 0.477,
  parts: [
  {
    vertices: [
      [-2.986,0.595,-0.55],
      [2.431,1.851,-0.55],
      [2.99,-0.566,-0.55],
      [-2.428,-1.82,-0.55],
      [2.431,1.851,2.382],
      [-2.986,0.595,2.305],
      [2.99,-0.566,2.422],
      [-2.428,-1.82,2.344],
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
await building.save("pand-12169309-amsterdam", "Pand 12169309 (Amsterdam)", "Pand 12169309 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
