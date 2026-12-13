// Pand 12171282 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012171282",
  origin: [120750.39,488525.02],
  groundHeight: 44.08,
  groundSamplePoints: [[1.55,1.709],[1.899,1.392],[1.2,2.026],[2.255,2.487]],
  groundNapM: 1.09,
  parts: [
  {
    vertices: [
      [-0.054,1.345,-0.55],
      [1.344,0.078,-0.55],
      [0.065,-1.329,-0.55],
      [-1.33,-0.064,-0.55],
      [1.344,0.078,2.226],
      [-0.054,1.345,2.221],
      [0.065,-1.329,2.398],
      [-1.33,-0.064,2.394],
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
await building.save("pand-12171282-amsterdam", "Pand 12171282 (Amsterdam)", "Pand 12171282 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
