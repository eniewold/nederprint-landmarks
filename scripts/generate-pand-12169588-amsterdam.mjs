// Pand 12169588 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012169588",
  origin: [120748.75,488292.99],
  groundHeight: 43.541,
  groundSamplePoints: [[2.277,0.569],[2.053,1.466],[2.503,-0.328],[3.296,0.824]],
  groundNapM: 0.551,
  parts: [
  {
    vertices: [
      [0.519,2.047,-0.55],
      [1.419,-1.543,-0.55],
      [-0.522,-2.028,-0.55],
      [-0.882,-0.59,-0.55],
      [-0.981,1.671,-0.55],
      [-0.522,-2.028,2.26],
      [1.419,-1.543,2.088],
      [0.519,2.047,2.125],
      [-0.981,1.671,2.259],
      [-0.882,-0.59,2.275],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [6,2,1],
      [2,6,5],
      [4,8,7],
      [7,0,4],
      [8,4,3],
      [3,9,8],
      [5,3,2],
      [3,5,9],
      [0,7,6],
      [6,1,0],
      [9,5,6],
      [7,8,9],
      [9,6,7],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12169588-amsterdam", "Pand 12169588 (Amsterdam)", "Pand 12169588 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
