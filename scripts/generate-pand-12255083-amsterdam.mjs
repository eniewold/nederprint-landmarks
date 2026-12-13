// Pand 12255083 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012255083",
  origin: [120868.72,487965.8],
  groundHeight: 43.706,
  groundSamplePoints: [[-2.003,-0.625],[-2.168,-0.095],[-1.839,-1.155],[-3.006,-0.936]],
  groundNapM: 0.716,
  parts: [
  {
    vertices: [
      [0.379,1.29,-0.55],
      [1.037,-0.83,-0.55],
      [-0.386,-1.273,-0.55],
      [-1.043,0.847,-0.55],
      [-0.386,-1.273,1.273],
      [1.037,-0.83,1.344],
      [-1.043,0.847,1.26],
      [0.379,1.29,1.331],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [6,3,2],
      [2,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12255083-amsterdam", "Pand 12255083 (Amsterdam)", "Pand 12255083 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
