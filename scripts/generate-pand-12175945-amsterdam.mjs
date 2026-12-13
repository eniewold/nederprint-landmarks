// Pand 12175945 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175945",
  origin: [121111.18,488660.28],
  groundHeight: 44.429,
  groundSamplePoints: [[0.236,2.662],[-0.686,2.742],[1.157,2.582],[0.327,3.708]],
  groundNapM: 1.439,
  parts: [
  {
    vertices: [
      [1.959,1.147,-0.55],
      [1.732,-1.482,-0.55],
      [-1.955,-1.163,-0.55],
      [-1.726,1.468,-0.55],
      [0.587,1.267,-0.55],
      [0.41,-1.367,-0.55],
      [1.959,1.147,2.168],
      [0.587,1.267,2.744],
      [-1.955,-1.163,2.195],
      [0.41,-1.367,2.653],
      [-1.726,1.468,2.296],
      [1.732,-1.482,2.099],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [4,7,6],
      [6,0,4],
      [8,2,5],
      [5,9,8],
      [8,3,2],
      [3,8,10],
      [3,10,4],
      [7,4,10],
      [11,5,1],
      [5,11,9],
      [0,6,11],
      [11,1,0],
      [8,9,7],
      [7,10,8],
      [7,9,6],
      [11,6,9],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12175945-amsterdam", "Pand 12175945 (Amsterdam)", "Pand 12175945 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
