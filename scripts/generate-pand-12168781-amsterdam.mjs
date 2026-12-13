// Pand 12168781 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012168781",
  origin: [120548.23,486643.62],
  groundHeight: 43.811,
  groundSamplePoints: [[-2.78,-1.455],[-2.027,-2.892],[-3.533,-0.017],[-3.71,-1.942]],
  groundNapM: 0.821,
  parts: [
  {
    vertices: [
      [-0.078,-3.706,-0.55],
      [-1.178,-1.606,-0.55],
      [1.327,-0.969,-0.55],
      [2.189,-2.529,-0.55],
      [1.327,-0.969,1.333],
      [-1.178,-1.606,2.173],
      [2.189,-2.529,1.323],
      [-0.078,-3.706,2.14],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,4],
      [4,2,1],
      [2,4,6],
      [6,3,2],
      [6,0,3],
      [0,6,7],
      [7,1,0],
      [1,7,5],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12168781-amsterdam", "Pand 12168781 (Amsterdam)", "Pand 12168781 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
