// Pand 12182641 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182641",
  origin: [122282.4,486824.11],
  groundHeight: 45.267,
  groundSamplePoints: [[-1.894,-1.273],[-0.785,-2.992],[-3.003,0.447],[-2.777,-1.842]],
  groundNapM: 2.277,
  parts: [
  {
    vertices: [
      [-2.977,2.912,-0.55],
      [-1.408,3.922,-0.55],
      [2.93,-2.8,-0.55],
      [1.459,-3.967,-0.55],
      [-1.408,3.922,1.302],
      [-2.977,2.912,2.077],
      [2.93,-2.8,1.311],
      [1.459,-3.967,2.105],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12182641-amsterdam", "Pand 12182641 (Amsterdam)", "Pand 12182641 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
