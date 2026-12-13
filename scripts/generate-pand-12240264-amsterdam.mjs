// Pand 12240264 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012240264",
  origin: [120453.87,486838.11],
  groundHeight: 43.591,
  groundSamplePoints: [[2.535,1.297],[2.308,1.742],[2.763,0.851],[3.47,1.774]],
  groundNapM: 0.601,
  parts: [
  {
    vertices: [
      [0.879,1.57,-0.55],
      [1.789,-0.212,-0.55],
      [-0.884,-1.575,-0.55],
      [-1.793,0.205,-0.55],
      [1.789,-0.212,2.271],
      [0.879,1.57,2.243],
      [-0.884,-1.575,2.336],
      [-1.793,0.205,2.308],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12240264-amsterdam", "Pand 12240264 (Amsterdam)", "Pand 12240264 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
