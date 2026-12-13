// Pand 12176296 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176296",
  origin: [120955.93,488480.35],
  groundHeight: 45.295,
  groundSamplePoints: [[-0.468,3.863],[-2.18,2.019],[-3.892,0.175],[-2.95,2.733]],
  groundNapM: 2.305,
  parts: [
  {
    vertices: [
      [2.232,4.792,-0.55],
      [4.607,2.588,-0.55],
      [-2.239,-4.788,-0.55],
      [-4.614,-2.584,-0.55],
      [4.607,2.588,2.3],
      [2.232,4.792,2.358],
      [-2.239,-4.788,2.342],
      [-4.614,-2.584,2.4],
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
await building.save("pand-12176296-amsterdam", "Pand 12176296 (Amsterdam)", "Pand 12176296 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
