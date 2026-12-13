// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012244352",
  origin: [123271.6,486320.65],
  groundHeight: 43.95,
  groundSamplePoints: [[2.35,0.435],[2.703,-0.007],[1.997,0.876],[3.17,1.09]],
  groundNapM: 0.96,
  parts: [
  {
    vertices: [
      [-1.182,-0.938,-0.55],
      [-0.827,2.241,-0.55],
      [1.998,-1.293,-0.55],
      [1.998,-1.293,2.526],
      [-0.827,2.241,2.478],
      [-1.182,-0.938,2.559],
    ],
    faces: [
      [0,1,2],
      [1,4,2],
      [3,2,4],
      [3,0,2],
      [0,3,5],
      [4,1,0],
      [0,5,4],
      [5,3,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("alexanderkade-17-12244352-amsterdam", "Alexanderkade 17 (Amsterdam)", "Alexanderkade 17 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
