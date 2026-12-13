// Pand 12182012 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012182012",
  origin: [122229.85,486233.94],
  groundHeight: 44.072,
  groundSamplePoints: [[0.81,-2.606],[2.875,-1.958],[-1.254,-3.255],[1.125,-3.608]],
  groundNapM: 1.082,
  parts: [
  {
    vertices: [
      [-4.541,0.02,-0.55],
      [3.739,2.621,-0.55],
      [4.533,-0.019,-0.55],
      [-3.726,-2.612,-0.55],
      [3.739,2.621,2.317],
      [-4.541,0.02,2.318],
      [4.533,-0.019,2.297],
      [-3.726,-2.612,2.297],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,7,3],
      [7,2,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12182012-amsterdam", "Pand 12182012 (Amsterdam)", "Pand 12182012 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
