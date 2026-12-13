// Pand 12254389 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012254389",
  origin: [122465.41,486977.33],
  groundHeight: 44.989,
  groundSamplePoints: [[1.997,-0.214],[2.061,0.381],[1.934,-0.809],[3.041,-0.325]],
  groundNapM: 1.999,
  parts: [
  {
    vertices: [
      [0.528,-1.275,-0.55],
      [-0.779,-1.134,-0.55],
      [-0.525,1.246,-0.55],
      [0.782,1.107,-0.55],
      [0.528,-1.275,2.388],
      [0.782,1.107,2.374],
      [-0.525,1.246,2.379],
      [-0.779,-1.134,2.392],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12254389-amsterdam", "Pand 12254389 (Amsterdam)", "Pand 12254389 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
