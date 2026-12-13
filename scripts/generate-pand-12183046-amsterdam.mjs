// Pand 12183046 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012183046",
  origin: [121980.32,486021.96],
  groundHeight: 43.61,
  groundSamplePoints: [[0.562,-1.862],[-0.165,-2.078],[1.289,-1.645],[0.862,-2.868]],
  groundNapM: 0.62,
  parts: [
  {
    vertices: [
      [1.631,-0.134,-0.55],
      [-1.278,-1.0,-0.55],
      [-1.648,0.104,-0.55],
      [1.28,1.006,-0.55],
      [-1.278,-1.0,1.347],
      [1.631,-0.134,1.351],
      [1.28,1.006,2.017],
      [-1.648,0.104,2.005],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12183046-amsterdam", "Pand 12183046 (Amsterdam)", "Pand 12183046 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
