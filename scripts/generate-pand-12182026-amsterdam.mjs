// Pand 12182026 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182026",
  origin: [122182.45,486166.14],
  groundHeight: 44.021,
  groundSamplePoints: [[0.821,-2.713],[0.352,-2.861],[1.29,-2.565],[1.136,-3.715]],
  groundNapM: 1.031,
  parts: [
  {
    vertices: [
      [-1.362,1.126,-0.55],
      [0.534,1.707,-0.55],
      [1.352,-1.127,-0.55],
      [-0.525,-1.718,-0.55],
      [0.534,1.707,2.403],
      [-1.362,1.126,2.376],
      [1.352,-1.127,2.394],
      [-0.525,-1.718,2.367],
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
await building.save("pand-12182026-amsterdam", "Pand 12182026 (Amsterdam)", "Pand 12182026 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
