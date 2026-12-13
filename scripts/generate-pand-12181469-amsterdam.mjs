// Pand 12181469 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181469",
  origin: [122842.16,486325.81],
  groundHeight: 43.569,
  groundSamplePoints: [[3.524,-4.033],[4.345,-2.595]],
  groundNapM: 0.579,
  parts: [
  {
    vertices: [
      [-4.812,-1.153,-0.55],
      [-1.26,5.02,-0.55],
      [0.813,3.827,-0.55],
      [0.563,3.395,-0.55],
      [4.811,0.95,-0.55],
      [1.528,-4.803,-0.55],
      [0.563,3.395,2.259],
      [-1.26,5.02,2.259],
      [0.813,3.827,2.262],
      [4.811,0.95,2.265],
      [-4.812,-1.153,2.228],
      [1.528,-4.803,2.236],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,8,6],
      [6,3,2],
      [3,6,4],
      [9,4,6],
      [10,1,0],
      [1,10,7],
      [1,7,2],
      [8,2,7],
      [10,0,5],
      [5,11,10],
      [4,9,11],
      [11,5,4],
      [7,10,6],
      [6,8,7],
      [11,9,6],
      [11,6,10],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181469-amsterdam", "Pand 12181469 (Amsterdam)", "Pand 12181469 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
