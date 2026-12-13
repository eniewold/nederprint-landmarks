// Pand 12174242 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012174242",
  origin: [120447.18,487555.72],
  groundHeight: 43.272,
  groundSamplePoints: [[2.715,1.001],[2.385,1.94],[3.045,0.062],[3.706,1.349]],
  groundNapM: 0.282,
  parts: [
  {
    vertices: [
      [0.784,2.422,-0.55],
      [2.106,-1.335,-0.55],
      [-0.785,-2.446,-0.55],
      [-2.104,1.313,-0.55],
      [-0.785,-2.446,0.737],
      [2.106,-1.335,0.729],
      [-2.104,1.313,0.73],
      [0.784,2.422,0.722],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [6,3,2],
      [2,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12174242-amsterdam", "Pand 12174242 (Amsterdam)", "Pand 12174242 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
