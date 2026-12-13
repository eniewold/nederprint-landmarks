// Pand 12169320 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012169320",
  origin: [120777.27,488349.11],
  groundHeight: 43.718,
  groundSamplePoints: [[-0.541,2.335],[0.847,2.656],[-1.93,2.013],[-0.778,3.358]],
  groundNapM: 0.728,
  parts: [
  {
    vertices: [
      [-3.012,0.388,-0.55],
      [2.54,1.675,-0.55],
      [3.014,-0.371,-0.55],
      [-2.538,-1.659,-0.55],
      [2.54,1.675,2.306],
      [-3.012,0.388,2.195],
      [3.014,-0.371,2.506],
      [-2.538,-1.659,2.395],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12169320-amsterdam", "Pand 12169320 (Amsterdam)", "Pand 12169320 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
