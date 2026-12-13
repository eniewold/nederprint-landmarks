// Pand 12176576 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176576",
  origin: [120937.75,488480.45],
  groundHeight: 45.24,
  groundSamplePoints: [[1.628,-1.516],[1.199,-1.976],[2.057,-1.056],[2.396,-2.232]],
  groundNapM: 2.25,
  parts: [
  {
    vertices: [
      [-0.216,-1.512,-0.55],
      [-1.497,-0.318,-0.55],
      [0.22,1.523,-0.55],
      [1.499,0.329,-0.55],
      [0.22,1.523,2.168],
      [-1.497,-0.318,2.132],
      [-0.216,-1.512,2.162],
      [1.499,0.329,2.198],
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
await building.save("pand-12176576-amsterdam", "Pand 12176576 (Amsterdam)", "Pand 12176576 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
