// Pand 12181274 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181274",
  origin: [122513.38,486280.76],
  groundHeight: 44.132,
  groundSamplePoints: [[-2.878,-0.884],[-3.335,0.606],[-2.422,-2.374],[-3.882,-1.191]],
  groundNapM: 1.142,
  parts: [
  {
    vertices: [
      [-2.05,2.157,-0.55],
      [-2.18,2.594,-0.55],
      [0.667,3.468,-0.55],
      [2.495,-2.493,-0.55],
      [-0.678,-3.465,-0.55],
      [-2.369,2.051,-0.55],
      [-0.678,-3.465,1.359],
      [2.495,-2.493,2.33],
      [-2.369,2.051,2.02],
      [-2.05,2.157,2.056],
      [0.667,3.468,2.385],
      [-2.18,2.594,2.061],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [6,5,4],
      [5,6,8],
      [5,8,0],
      [9,0,8],
      [2,10,7],
      [7,3,2],
      [1,11,2],
      [10,2,11],
      [9,1,0],
      [1,9,11],
      [7,10,9],
      [8,6,9],
      [11,9,10],
      [7,9,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181274-amsterdam", "Pand 12181274 (Amsterdam)", "Pand 12181274 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
