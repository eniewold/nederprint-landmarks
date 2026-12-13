// Pand 12176363 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176363",
  origin: [120896.23,487528.61],
  groundHeight: 44.059,
  groundSamplePoints: [[-1.905,1.085],[-2.149,0.657],[-1.66,1.514],[-2.816,1.606]],
  groundNapM: 1.069,
  parts: [
  {
    vertices: [
      [-0.242,1.28,-0.55],
      [1.226,0.44,-0.55],
      [0.249,-1.271,-0.55],
      [-1.222,-0.433,-0.55],
      [1.226,0.44,2.996],
      [-0.242,1.28,3.067],
      [0.249,-1.271,2.955],
      [-1.222,-0.433,3.026],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12176363-amsterdam", "Pand 12176363 (Amsterdam)", "Pand 12176363 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
