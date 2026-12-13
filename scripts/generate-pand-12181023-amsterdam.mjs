// Pand 12181023 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181023",
  origin: [122389.14,486387.9],
  groundHeight: 43.824,
  groundSamplePoints: [[-2.206,-0.633],[-1.459,-3.228],[-2.953,1.962],[-3.215,-0.924]],
  groundNapM: 0.834,
  parts: [
  {
    vertices: [
      [2.396,-4.924,-0.55],
      [0.581,-5.446,-0.55],
      [-2.407,4.932,-0.55],
      [-0.592,5.454,-0.55],
      [0.581,-5.446,2.274],
      [2.396,-4.924,2.239],
      [-0.592,5.454,2.345],
      [-2.407,4.932,2.38],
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
await building.save("pand-12181023-amsterdam", "Pand 12181023 (Amsterdam)", "Pand 12181023 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
