// Pand 12174765 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012174765",
  origin: [120684.36,486659.8],
  groundHeight: 44.04,
  groundSamplePoints: [[-1.087,1.998],[-0.06,2.556],[-2.114,1.44],[-1.588,2.921]],
  groundNapM: 1.05,
  parts: [
  {
    vertices: [
      [1.612,1.912,-0.55],
      [2.501,0.292,-0.55],
      [-1.606,-1.941,-0.55],
      [-2.497,-0.32,-0.55],
      [2.501,0.292,2.277],
      [1.612,1.912,2.279],
      [-1.606,-1.941,2.212],
      [-2.497,-0.32,2.214],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12174765-amsterdam", "Pand 12174765 (Amsterdam)", "Pand 12174765 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
