// Pand 12181008 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181008",
  origin: [122524.21,486036.89],
  groundHeight: 44.307,
  groundSamplePoints: [[-0.742,2.232],[-0.268,2.39],[-1.217,2.075],[-1.073,3.229]],
  groundNapM: 1.317,
  parts: [
  {
    vertices: [
      [1.258,-0.629,-0.55],
      [-0.639,-1.258,-0.55],
      [-1.27,0.639,-0.55],
      [0.628,1.27,-0.55],
      [-0.639,-1.258,2.216],
      [1.258,-0.629,2.042],
      [0.628,1.27,2.083],
      [-1.27,0.639,2.256],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181008-amsterdam", "Pand 12181008 (Amsterdam)", "Pand 12181008 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
