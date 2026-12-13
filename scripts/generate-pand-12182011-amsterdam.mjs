// Pand 12182011 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182011",
  origin: [122238.13,486236.54],
  groundHeight: 44.218,
  groundSamplePoints: [[0.813,-2.606],[2.89,-1.954],[-1.264,-3.258],[1.127,-3.608]],
  groundNapM: 1.228,
  parts: [
  {
    vertices: [
      [-4.541,0.021,-0.55],
      [3.735,2.619,-0.55],
      [4.56,-0.012,-0.55],
      [-3.747,-2.619,-0.55],
      [3.735,2.619,2.239],
      [-4.541,0.021,2.217],
      [4.56,-0.012,2.175],
      [-3.747,-2.619,2.153],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12182011-amsterdam", "Pand 12182011 (Amsterdam)", "Pand 12182011 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
