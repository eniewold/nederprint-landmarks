// Pand 12175905 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175905",
  origin: [121146.37,486101.64],
  groundHeight: 43.936,
  groundSamplePoints: [[-0.685,-1.821],[-0.92,-2.844],[-0.429,-1.879],[-0.664,-2.903]],
  groundNapM: 0.946,
  parts: [
  {
    vertices: [
      [-0.378,0.698,-0.55],
      [0.645,0.465,-0.55],
      [0.386,-0.667,-0.55],
      [-0.639,-0.433,-0.55],
      [0.645,0.465,2.444],
      [-0.378,0.698,2.426],
      [0.386,-0.667,2.782],
      [-0.639,-0.433,2.763],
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
await building.save("pand-12175905-amsterdam", "Pand 12175905 (Amsterdam)", "Pand 12175905 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
