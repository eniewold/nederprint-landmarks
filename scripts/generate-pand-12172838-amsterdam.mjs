// Pand 12172838 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012172838",
  origin: [120837.5,488590.29],
  groundHeight: 45.412,
  groundSamplePoints: [[-2.178,2.02],[-2.948,2.734],[-3.893,0.173],[-0.464,3.866]],
  groundNapM: 2.422,
  parts: [
  {
    vertices: [
      [2.24,4.798,-0.55],
      [4.615,2.593,-0.55],
      [-2.242,-4.792,-0.55],
      [-4.617,-2.588,-0.55],
      [-4.617,-2.588,2.337],
      [4.615,2.593,2.322],
      [2.24,4.798,2.369],
      [-2.242,-4.792,2.29],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,6,5],
      [5,1,0],
      [1,5,7],
      [7,2,1],
      [4,0,3],
      [0,4,6],
      [7,3,2],
      [3,7,4],
      [5,6,7],
      [4,7,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12172838-amsterdam", "Pand 12172838 (Amsterdam)", "Pand 12172838 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
