// Pand 12170349 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012170349",
  origin: [122951.24,487115.9],
  groundHeight: 45.253,
  groundSamplePoints: [[-2.698,-1.385],[-2.034,-2.674],[-3.363,-0.096],[-3.632,-1.866]],
  groundNapM: 2.263,
  parts: [
  {
    vertices: [
      [2.825,-1.811,-0.55],
      [-0.168,-3.333,-0.55],
      [-2.826,1.821,-0.55],
      [0.168,3.344,-0.55],
      [-2.826,1.821,2.315],
      [-0.168,-3.333,2.281],
      [2.825,-1.811,2.301],
      [0.168,3.344,2.335],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [0,6,5],
      [3,7,6],
      [6,0,3],
      [5,2,1],
      [2,5,4],
      [2,4,3],
      [7,3,4],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12170349-amsterdam", "Pand 12170349 (Amsterdam)", "Pand 12170349 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
