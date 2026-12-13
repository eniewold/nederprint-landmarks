// Pand 12173093 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173093",
  origin: [120766.16,488346.53],
  groundHeight: 43.659,
  groundSamplePoints: [[-0.537,2.341],[0.851,2.662],[-1.926,2.019],[-0.774,3.363]],
  groundNapM: 0.669,
  parts: [
  {
    vertices: [
      [-3.008,0.394,-0.55],
      [2.544,1.68,-0.55],
      [3.018,-0.366,-0.55],
      [-2.534,-1.654,-0.55],
      [2.544,1.68,2.246],
      [-3.008,0.394,2.224],
      [3.018,-0.366,2.396],
      [-2.534,-1.654,2.374],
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
await building.save("pand-12173093-amsterdam", "Pand 12173093 (Amsterdam)", "Pand 12173093 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
