// Pand 12173401 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173401",
  origin: [120808.22,487892.12],
  groundHeight: 43.805,
  groundSamplePoints: [[-0.655,2.046],[-1.072,1.913],[-0.238,2.179],[-0.973,3.046]],
  groundNapM: 0.815,
  parts: [
  {
    vertices: [
      [1.075,-0.487,-0.55],
      [-0.593,-1.017,-0.55],
      [-1.078,0.507,-0.55],
      [0.59,1.038,-0.55],
      [1.075,-0.487,2.488],
      [0.59,1.038,2.417],
      [-1.078,0.507,2.38],
      [-0.593,-1.017,2.451],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12173401-amsterdam", "Pand 12173401 (Amsterdam)", "Pand 12173401 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
