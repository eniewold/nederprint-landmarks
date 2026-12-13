// Pand 12165103 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012165103",
  origin: [120935.17,488494.39],
  groundHeight: 45.403,
  groundSamplePoints: [[-1.494,-1.63],[6.146,-8.724],[-9.134,5.465],[-2.209,-2.399]],
  groundNapM: 2.413,
  parts: [
  {
    vertices: [
      [15.88,-13.559,-0.55],
      [14.704,-14.826,-0.55],
      [-15.855,13.552,-0.55],
      [-14.678,14.819,-0.55],
      [15.88,-13.559,2.223],
      [-14.678,14.819,2.115],
      [-15.855,13.552,2.166],
      [14.704,-14.826,2.274],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,0],
      [4,0,5],
      [5,3,2],
      [2,6,5],
      [6,2,1],
      [1,7,6],
      [0,4,1],
      [7,1,4],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12165103-amsterdam", "Pand 12165103 (Amsterdam)", "Pand 12165103 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
