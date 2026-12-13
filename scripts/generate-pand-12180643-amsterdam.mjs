// Pand 12180643 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180643",
  origin: [123056.43,487323.6],
  groundHeight: 45.0,
  groundSamplePoints: [[-0.82,-2.871],[-1.616,-2.643],[-0.025,-3.099],[-1.11,-3.88]],
  groundNapM: 2.01,
  parts: [
  {
    vertices: [
      [1.203,-1.814,-0.55],
      [1.03,-1.774,-0.55],
      [0.985,-1.974,-0.55],
      [-2.038,-1.106,-0.55],
      [-1.138,2.046,-0.55],
      [2.043,1.133,-0.55],
      [2.043,1.133,2.417],
      [-1.138,2.046,2.393],
      [-2.038,-1.106,2.363],
      [0.985,-1.974,2.386],
      [1.03,-1.774,2.388],
      [1.203,-1.814,2.39],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,5],
      [6,5,7],
      [8,3,2],
      [2,9,8],
      [1,10,9],
      [9,2,1],
      [5,6,11],
      [11,0,5],
      [8,4,3],
      [4,8,7],
      [10,1,0],
      [0,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180643-amsterdam", "Pand 12180643 (Amsterdam)", "Pand 12180643 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
