// Pand 12175800 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175800",
  origin: [121156.51,486099.31],
  groundHeight: 43.927,
  groundSamplePoints: [[-0.688,-1.818],[-0.924,-2.842],[-0.433,-1.877],[-0.668,-2.901]],
  groundNapM: 0.937,
  parts: [
  {
    vertices: [
      [0.642,0.466,-0.55],
      [0.381,-0.665,-0.55],
      [-0.642,-0.43,-0.55],
      [-0.381,0.7,-0.55],
      [0.381,-0.665,2.57],
      [0.642,0.466,2.615],
      [-0.381,0.7,2.589],
      [-0.642,-0.43,2.544],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12175800-amsterdam", "Pand 12175800 (Amsterdam)", "Pand 12175800 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
