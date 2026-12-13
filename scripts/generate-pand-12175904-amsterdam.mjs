// Pand 12175904 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012175904",
  origin: [121147.4,486101.41],
  groundHeight: 43.935,
  groundSamplePoints: [[-0.692,-1.825],[-0.927,-2.849],[-0.436,-1.884],[-0.671,-2.908]],
  groundNapM: 0.945,
  parts: [
  {
    vertices: [
      [-0.385,0.695,-0.55],
      [0.639,0.459,-0.55],
      [0.378,-0.672,-0.55],
      [-0.644,-0.437,-0.55],
      [0.639,0.459,2.551],
      [-0.385,0.695,2.519],
      [0.378,-0.672,2.624],
      [-0.644,-0.437,2.592],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12175904-amsterdam", "Pand 12175904 (Amsterdam)", "Pand 12175904 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
