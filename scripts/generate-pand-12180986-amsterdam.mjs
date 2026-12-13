// Pand 12180986 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180986",
  origin: [122968.28,487114.72],
  groundHeight: 45.156,
  groundSamplePoints: [[3.09,3.43],[-1.6,8.09],[7.779,-1.23],[3.83,4.175]],
  groundNapM: 2.166,
  parts: [
  {
    vertices: [
      [11.519,-6.838,-0.55],
      [6.806,-11.642,-0.55],
      [-4.592,-0.308,-0.55],
      [-3.582,0.753,-0.55],
      [-6.984,4.171,-0.55],
      [-8.074,3.108,-0.55],
      [-12.004,6.996,-0.55],
      [-7.239,11.804,-0.55],
      [-7.239,11.804,2.041],
      [-12.004,6.996,1.346],
      [-8.074,3.108,1.341],
      [-6.984,4.171,1.35],
      [-3.582,0.753,1.345],
      [-4.592,-0.308,1.337],
      [6.806,-11.642,1.322],
      [11.519,-6.838,1.359],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [1,3,0],
      [4,6,7],
      [7,0,3],
      [3,4,7],
      [9,7,6],
      [7,9,8],
      [10,6,5],
      [6,10,9],
      [10,5,4],
      [4,11,10],
      [12,4,3],
      [4,12,11],
      [13,3,2],
      [3,13,12],
      [0,15,14],
      [14,1,0],
      [14,2,1],
      [2,14,13],
      [7,8,15],
      [15,0,7],
      [13,14,12],
      [9,10,11],
      [15,12,14],
      [8,9,11],
      [12,15,8],
      [8,11,12],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180986-amsterdam", "Pand 12180986 (Amsterdam)", "Pand 12180986 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
