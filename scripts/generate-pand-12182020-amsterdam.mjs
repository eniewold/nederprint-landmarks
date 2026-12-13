// Pand 12182020 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182020",
  origin: [122173.73,486214.11],
  groundHeight: 43.62,
  groundSamplePoints: [[-0.782,2.7],[-2.193,2.284],[0.63,3.116],[-1.078,3.707]],
  groundNapM: 0.63,
  parts: [
  {
    vertices: [
      [-3.225,0.576,-0.55],
      [2.42,2.239,-0.55],
      [3.224,-0.582,-0.55],
      [-2.428,-2.242,-0.55],
      [2.42,2.239,2.051],
      [-3.225,0.576,2.288],
      [3.224,-0.582,2.069],
      [-2.428,-2.242,2.306],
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
await building.save("pand-12182020-amsterdam", "Pand 12182020 (Amsterdam)", "Pand 12182020 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
