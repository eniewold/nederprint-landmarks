// Pand 12180474 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180474",
  origin: [122659.89,487759.1],
  groundHeight: 45.316,
  groundSamplePoints: [[0.29,-2.591],[1.157,-2.494],[-0.577,-2.688],[0.407,-3.635]],
  groundNapM: 2.326,
  parts: [
  {
    vertices: [
      [-1.592,-1.433,-0.55],
      [-1.872,1.07,-0.55],
      [1.597,1.457,-0.55],
      [1.876,-1.047,-0.55],
      [-1.592,-1.433,2.237],
      [1.876,-1.047,2.301],
      [1.597,1.457,2.424],
      [-1.872,1.07,2.361],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180474-amsterdam", "Pand 12180474 (Amsterdam)", "Pand 12180474 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
