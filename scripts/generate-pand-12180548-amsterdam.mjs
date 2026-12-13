// Pand 12180548 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180548",
  origin: [123306.95,487059.57],
  groundHeight: 44.827,
  groundSamplePoints: [[-1.835,-1.845],[-2.74,-0.944],[-0.93,-2.747],[-2.576,-2.589]],
  groundNapM: 1.837,
  parts: [
  {
    vertices: [
      [-2.692,0.925,-0.55],
      [-0.923,2.703,-0.55],
      [2.699,-0.903,-0.55],
      [0.928,-2.681,-0.55],
      [-0.923,2.703,2.369],
      [-2.692,0.925,2.384],
      [2.699,-0.903,2.308],
      [0.928,-2.681,2.323],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180548-amsterdam", "Pand 12180548 (Amsterdam)", "Pand 12180548 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
