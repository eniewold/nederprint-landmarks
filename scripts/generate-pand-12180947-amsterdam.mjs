// Pand 12180947 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180947",
  origin: [122356.07,486375.78],
  groundHeight: 44.102,
  groundSamplePoints: [[-0.771,2.65],[-3.184,1.947],[1.642,3.353],[-1.064,3.658]],
  groundNapM: 1.112,
  parts: [
  {
    vertices: [
      [-4.435,-2.763,-0.55],
      [-5.223,-0.05,-0.55],
      [4.429,2.763,-0.55],
      [5.22,0.05,-0.55],
      [-5.223,-0.05,1.314],
      [-4.435,-2.763,1.354],
      [5.22,0.05,1.362],
      [4.429,2.763,1.323],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180947-amsterdam", "Pand 12180947 (Amsterdam)", "Pand 12180947 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
