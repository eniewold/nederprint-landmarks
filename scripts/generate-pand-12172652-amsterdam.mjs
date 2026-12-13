// Pand 12172652 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012172652",
  origin: [120754.59,488521.22],
  groundHeight: 44.029,
  groundSamplePoints: [[1.553,1.7],[1.909,1.378],[1.198,2.022],[2.258,2.478]],
  groundNapM: 1.039,
  parts: [
  {
    vertices: [
      [-0.064,1.346,-0.55],
      [1.36,0.058,-0.55],
      [0.06,-1.329,-0.55],
      [-1.34,-0.063,-0.55],
      [1.36,0.058,2.32],
      [-0.064,1.346,2.293],
      [0.06,-1.329,2.402],
      [-1.34,-0.063,2.375],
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
await building.save("pand-12172652-amsterdam", "Pand 12172652 (Amsterdam)", "Pand 12172652 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
