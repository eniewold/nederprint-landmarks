// Pand 12174058 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012174058",
  origin: [120488.13,487789.56],
  groundHeight: 44.078,
  groundSamplePoints: [[-0.92,2.697],[-1.394,2.536],[-0.447,2.858],[-1.259,3.691]],
  groundNapM: 1.088,
  parts: [
  {
    vertices: [
      [-1.429,1.086,-0.55],
      [0.464,1.73,-0.55],
      [1.073,-0.057,-0.55],
      [-0.804,-0.751,-0.55],
      [0.464,1.73,2.313],
      [-1.429,1.086,2.344],
      [1.073,-0.057,2.314],
      [-0.804,-0.751,2.346],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12174058-amsterdam", "Pand 12174058 (Amsterdam)", "Pand 12174058 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
