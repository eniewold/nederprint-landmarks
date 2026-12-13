// Pand 12172842 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012172842",
  origin: [120840.94,488587.09],
  groundHeight: 45.388,
  groundSamplePoints: [[3.901,-0.18],[2.186,-2.027],[0.472,-3.873],[2.956,-2.741]],
  groundNapM: 2.398,
  parts: [
  {
    vertices: [
      [2.238,4.806,-0.55],
      [4.626,2.589,-0.55],
      [-2.231,-4.798,-0.55],
      [-4.621,-2.579,-0.55],
      [4.626,2.589,2.364],
      [2.238,4.806,2.317],
      [-2.231,-4.798,2.397],
      [-4.621,-2.579,2.35],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12172842-amsterdam", "Pand 12172842 (Amsterdam)", "Pand 12172842 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
