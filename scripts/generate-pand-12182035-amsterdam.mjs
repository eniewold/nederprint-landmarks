// Pand 12182035 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182035",
  origin: [122180.78,486216.18],
  groundHeight: 43.64,
  groundSamplePoints: [[-0.785,2.707],[-2.897,2.084],[1.327,3.329],[-1.082,3.714]],
  groundNapM: 0.65,
  parts: [
  {
    vertices: [
      [-4.63,0.169,-0.55],
      [3.817,2.659,-0.55],
      [4.641,-0.163,-0.55],
      [-3.826,-2.652,-0.55],
      [3.817,2.659,2.166],
      [-4.63,0.169,2.142],
      [4.641,-0.163,2.278],
      [-3.826,-2.652,2.254],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12182035-amsterdam", "Pand 12182035 (Amsterdam)", "Pand 12182035 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
