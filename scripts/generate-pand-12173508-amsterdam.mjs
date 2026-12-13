// Pand 12173508 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173508",
  origin: [120418.3,488064.21],
  groundHeight: 44.141,
  groundSamplePoints: [[-2.087,0.851],[-2.281,0.374],[-1.894,1.329],[-3.06,1.246]],
  groundNapM: 1.151,
  parts: [
  {
    vertices: [
      [-1.224,-0.611,-0.55],
      [-0.45,1.299,-0.55],
      [1.219,0.62,-0.55],
      [0.445,-1.289,-0.55],
      [-0.45,1.299,2.363],
      [-1.224,-0.611,2.277],
      [1.219,0.62,2.334],
      [0.445,-1.289,2.249],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12173508-amsterdam", "Pand 12173508 (Amsterdam)", "Pand 12173508 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
