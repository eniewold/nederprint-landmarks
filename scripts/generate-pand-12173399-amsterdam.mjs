// Pand 12173399 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173399",
  origin: [120809.19,487889.07],
  groundHeight: 43.912,
  groundSamplePoints: [[-0.238,2.18],[-0.556,3.18],[-0.655,2.047],[-0.973,3.047]],
  groundNapM: 0.922,
  parts: [
  {
    vertices: [
      [1.076,-0.492,-0.55],
      [-0.592,-1.021,-0.55],
      [-1.078,0.503,-0.55],
      [0.59,1.034,-0.55],
      [-0.592,-1.021,11.281],
      [1.076,-0.492,11.288],
      [0.59,1.034,11.556],
      [-1.078,0.503,11.548],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12173399-amsterdam", "Pand 12173399 (Amsterdam)", "Pand 12173399 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
