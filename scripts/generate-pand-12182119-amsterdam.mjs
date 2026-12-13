// Pand 12182119 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182119",
  origin: [122097.81,487286.82],
  groundHeight: 44.875,
  groundSamplePoints: [[1.739,-1.527],[2.109,-1.106],[1.369,-1.948],[2.528,-2.22]],
  groundNapM: 1.885,
  parts: [
  {
    vertices: [
      [-0.014,-1.493,-0.55],
      [-1.464,-0.218,-0.55],
      [0.015,1.466,-0.55],
      [1.464,0.192,-0.55],
      [-1.464,-0.218,2.13],
      [-0.014,-1.493,2.115],
      [1.464,0.192,2.138],
      [0.015,1.466,2.154],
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
await building.save("pand-12182119-amsterdam", "Pand 12182119 (Amsterdam)", "Pand 12182119 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
