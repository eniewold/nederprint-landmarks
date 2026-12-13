// Pand 12176100 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176100",
  origin: [121141.63,488290.11],
  groundHeight: 45.084,
  groundSamplePoints: [[-2.095,1.163],[-2.449,0.51],[-1.74,1.817],[-3.017,1.664]],
  groundNapM: 2.094,
  parts: [
  {
    vertices: [
      [1.751,0.319,-0.55],
      [-0.057,-1.673,-0.55],
      [-1.615,-0.794,-0.55],
      [-0.197,1.819,-0.55],
      [-0.057,-1.673,1.235],
      [1.751,0.319,1.283],
      [-0.197,1.819,1.291],
      [-1.615,-0.794,1.236],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12176100-amsterdam", "Pand 12176100 (Amsterdam)", "Pand 12176100 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
