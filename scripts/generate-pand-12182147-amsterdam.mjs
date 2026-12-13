// Pand 12182147 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182147",
  origin: [122087.16,487274.84],
  groundHeight: 44.885,
  groundSamplePoints: [[1.806,-1.586],[2.176,-1.165],[1.436,-2.007],[2.595,-2.279]],
  groundNapM: 1.895,
  parts: [
  {
    vertices: [
      [-0.054,1.539,-0.55],
      [1.531,0.147,-0.55],
      [0.051,-1.538,-0.55],
      [-1.533,-0.146,-0.55],
      [1.531,0.147,2.065],
      [-0.054,1.539,2.113],
      [0.051,-1.538,2.194],
      [-1.533,-0.146,2.242],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12182147-amsterdam", "Pand 12182147 (Amsterdam)", "Pand 12182147 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
