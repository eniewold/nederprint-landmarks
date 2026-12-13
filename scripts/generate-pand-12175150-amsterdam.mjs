// Pand 12175150 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175150",
  origin: [121321.04,488222.33],
  groundHeight: 44.855,
  groundSamplePoints: [[-2.99,1.528],[-2.029,2.551],[-3.95,0.504],[-3.755,2.247]],
  groundNapM: 1.865,
  parts: [
  {
    vertices: [
      [4.027,-1.213,-0.55],
      [-3.925,-1.45,-0.55],
      [-0.082,2.645,-0.55],
      [0.11,-1.33,-0.55],
      [-0.042,2.606,-0.55],
      [-0.042,2.606,0.777],
      [-0.082,2.645,0.75],
      [4.027,-1.213,0.786],
      [0.11,-1.33,4.083],
      [-3.925,-1.45,0.712],
    ],
    faces: [
      [4,1,2],
      [4,0,3],
      [1,4,3],
      [2,6,4],
      [5,4,6],
      [4,5,0],
      [7,0,5],
      [7,3,0],
      [3,7,8],
      [9,2,1],
      [2,9,6],
      [9,1,3],
      [3,8,9],
      [7,5,8],
      [5,6,9],
      [9,8,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12175150-amsterdam", "Pand 12175150 (Amsterdam)", "Pand 12175150 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
