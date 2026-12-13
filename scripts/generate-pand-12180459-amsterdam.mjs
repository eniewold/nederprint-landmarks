// Pand 12180459 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180459",
  origin: [122441.26,486244.85],
  groundHeight: 44.311,
  groundSamplePoints: [[-0.737,2.43],[-2.08,2.024],[0.606,2.836],[-1.04,3.435]],
  groundNapM: 1.321,
  parts: [
  {
    vertices: [
      [3.024,-0.327,-0.55],
      [-2.348,-1.951,-0.55],
      [-3.036,0.328,-0.55],
      [2.337,1.951,-0.55],
      [-2.348,-1.951,1.148],
      [3.024,-0.327,1.151],
      [2.337,1.951,1.168],
      [-3.036,0.328,1.165],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180459-amsterdam", "Pand 12180459 (Amsterdam)", "Pand 12180459 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
