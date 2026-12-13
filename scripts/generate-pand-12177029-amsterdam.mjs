// Pand 12177029 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012177029",
  origin: [120865.89,488555.22],
  groundHeight: 45.267,
  groundSamplePoints: [[-1.795,-1.939],[-2.571,-1.219],[-1.019,-2.658],[-2.509,-2.709]],
  groundNapM: 2.277,
  parts: [
  {
    vertices: [
      [-2.4285,0.493,-0.55],
      [-0.6375,2.381,-0.55],
      [2.4115,-0.462,-0.55],
      [0.6745,-2.385,-0.55],
      [-0.6375,2.381,0.652],
      [-0.9195,2.084,0.657],
      [-2.4285,0.493,0.6837],
      [2.4115,-0.462,0.6012],
      [0.6745,-2.385,0.6322],
      [-0.8055,-1.011,0.657],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,4],
      [0,6,5],
      [2,4,7],
      [4,2,1],
      [8,9,3],
      [6,0,9],
      [2,7,8],
      [8,3,2],
      [5,6,9],
      [7,4,5],
      [9,8,7],
      [7,5,9],
      [1,0,5],
      [9,0,3],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12177029-amsterdam", "Pand 12177029 (Amsterdam)", "Pand 12177029 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
