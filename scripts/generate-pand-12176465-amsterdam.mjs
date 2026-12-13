// Pand 12176465 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176465",
  origin: [120858.2,486674.55],
  groundHeight: 43.987,
  groundSamplePoints: [[3.885,2.781],[3.634,3.224],[4.135,2.337],[4.799,3.297]],
  groundNapM: 0.997,
  parts: [
  {
    vertices: [
      [-1.162,-3.512,-0.55],
      [-3.157,0.096,-0.55],
      [2.207,2.988,-0.55],
      [3.21,1.214,-0.55],
      [-3.157,0.096,2.382],
      [-1.162,-3.512,2.41],
      [3.21,1.214,2.387],
      [2.207,2.988,2.373],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [1,4,7],
      [7,2,1],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12176465-amsterdam", "Pand 12176465 (Amsterdam)", "Pand 12176465 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
