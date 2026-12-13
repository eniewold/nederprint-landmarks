// Pand 12180911 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180911",
  origin: [122097.32,486366.61],
  groundHeight: 44.891,
  groundSamplePoints: [[0.875,-2.879],[2.241,-2.465],[-0.492,-3.294],[1.179,-3.884]],
  groundNapM: 1.901,
  parts: [
  {
    vertices: [
      [3.212,-0.757,-0.55],
      [-2.253,-2.414,-0.55],
      [-3.219,0.771,-0.55],
      [2.247,2.426,-0.55],
      [-2.253,-2.414,2.104],
      [3.212,-0.757,2.033],
      [2.247,2.426,1.31],
      [-3.219,0.771,1.335],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180911-amsterdam", "Pand 12180911 (Amsterdam)", "Pand 12180911 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
