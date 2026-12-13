// Pand 12182340 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182340",
  origin: [121834.9,486068.69],
  groundHeight: 44.377,
  groundSamplePoints: [[-3.404,-1.101],[-3.163,-1.835],[-3.644,-0.367],[-4.402,-1.428]],
  groundNapM: 1.387,
  parts: [
  {
    vertices: [
      [2.628,-0.781,-0.55],
      [-1.639,-2.148,-0.55],
      [-2.602,0.789,-0.55],
      [1.619,2.144,-0.55],
      [-1.639,-2.148,2.079],
      [2.628,-0.781,2.094],
      [1.619,2.144,2.135],
      [-2.602,0.789,2.12],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12182340-amsterdam", "Pand 12182340 (Amsterdam)", "Pand 12182340 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
