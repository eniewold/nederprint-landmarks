// Pand 12182028 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182028",
  origin: [122181.63,486168.97],
  groundHeight: 44.068,
  groundSamplePoints: [[-0.798,2.701],[-0.319,2.843],[-1.278,2.559],[-1.097,3.707]],
  groundNapM: 1.078,
  parts: [
  {
    vertices: [
      [-1.375,1.124,-0.55],
      [0.543,1.693,-0.55],
      [1.354,-1.123,-0.55],
      [-0.542,-1.704,-0.55],
      [0.543,1.693,2.367],
      [-1.375,1.124,2.327],
      [1.354,-1.123,2.366],
      [-0.542,-1.704,2.326],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12182028-amsterdam", "Pand 12182028 (Amsterdam)", "Pand 12182028 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
