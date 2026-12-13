// Pand 12176297 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176297",
  origin: [120959.39,488477.14],
  groundHeight: 45.342,
  groundSamplePoints: [[2.173,-2.024],[3.885,-0.18],[2.943,-2.738],[4.655,-0.894]],
  groundNapM: 2.352,
  parts: [
  {
    vertices: [
      [-4.614,-2.585,-0.55],
      [2.234,4.792,-0.55],
      [4.609,2.587,-0.55],
      [-2.24,-4.789,-0.55],
      [2.234,4.792,2.262],
      [-4.614,-2.585,2.278],
      [4.609,2.587,2.282],
      [-2.24,-4.789,2.299],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12176297-amsterdam", "Pand 12176297 (Amsterdam)", "Pand 12176297 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
