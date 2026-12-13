// Pand 12176582 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176582",
  origin: [120934.56,488477.58],
  groundHeight: 45.168,
  groundSamplePoints: [[-1.264,-1.353],[-1.721,-0.927],[-0.807,-1.78],[-1.98,-2.121]],
  groundNapM: 2.178,
  parts: [
  {
    vertices: [
      [1.255,-0.48,-0.55],
      [0.571,-1.215,-0.55],
      [-1.258,0.491,-0.55],
      [-0.575,1.221,-0.55],
      [0.571,-1.215,2.289],
      [1.255,-0.48,2.25],
      [-0.575,1.221,2.186],
      [-1.258,0.491,2.225],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12176582-amsterdam", "Pand 12176582 (Amsterdam)", "Pand 12176582 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
