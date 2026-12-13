// Pand 12176583 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176583",
  origin: [120936.03,488478.61],
  groundHeight: 45.163,
  groundSamplePoints: [[1.631,-1.516],[2.061,-1.056],[1.202,-1.976],[2.399,-2.232]],
  groundNapM: 2.173,
  parts: [
  {
    vertices: [
      [0.223,1.522,-0.55],
      [1.503,0.328,-0.55],
      [-0.215,-1.51,-0.55],
      [-1.493,-0.317,-0.55],
      [1.503,0.328,2.253],
      [0.223,1.522,2.22],
      [-0.215,-1.51,2.237],
      [-1.493,-0.317,2.204],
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
await building.save("pand-12176583-amsterdam", "Pand 12176583 (Amsterdam)", "Pand 12176583 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
