// Pand 12180960 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180960",
  origin: [122723.59,486191.11],
  groundHeight: 44.308,
  groundSamplePoints: [[-3.611,-1.35],[-4.32,0.918],[-2.902,-3.618],[-4.613,-1.663]],
  groundNapM: 1.318,
  parts: [
  {
    vertices: [
      [1.526,5.202,-0.55],
      [2.714,1.559,-0.55],
      [1.761,1.262,-0.55],
      [2.244,-0.288,-0.55],
      [-1.419,-3.848,-0.55],
      [-3.743,3.589,-0.55],
      [2.714,1.559,1.314],
      [1.526,5.202,2.276],
      [1.761,1.262,1.318],
      [-3.743,3.589,2.339],
      [2.244,-0.288,1.253],
      [-1.419,-3.848,1.177],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [2,5,0],
      [5,2,4],
      [0,7,6],
      [6,1,0],
      [6,2,1],
      [2,6,8],
      [5,9,7],
      [7,0,5],
      [2,8,10],
      [10,3,2],
      [11,4,3],
      [3,10,11],
      [11,5,4],
      [5,11,9],
      [6,7,8],
      [11,10,8],
      [9,8,7],
      [9,11,8],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180960-amsterdam", "Pand 12180960 (Amsterdam)", "Pand 12180960 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
