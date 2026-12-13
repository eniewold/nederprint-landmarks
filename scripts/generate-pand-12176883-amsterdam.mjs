// Pand 12176883 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176883",
  origin: [120746.2,488528.83],
  groundHeight: 44.352,
  groundSamplePoints: [[-1.695,1.553],[-2.018,1.205],[-1.371,1.901],[-2.464,2.268]],
  groundNapM: 1.362,
  parts: [
  {
    vertices: [
      [-0.058,1.333,-0.55],
      [1.34,0.066,-0.55],
      [0.063,-1.34,-0.55],
      [-1.353,-0.059,-0.55],
      [1.34,0.066,1.36],
      [-0.058,1.333,1.367],
      [0.063,-1.34,2.147],
      [-1.353,-0.059,2.165],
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
await building.save("pand-12176883-amsterdam", "Pand 12176883 (Amsterdam)", "Pand 12176883 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
