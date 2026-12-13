// Pand 100092555 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100100092555",
  origin: [120551.55,487245.79],
  groundHeight: 43.762,
  groundSamplePoints: [[1.254,-3.027],[2.395,-2.556],[0.114,-3.498],[1.655,-3.997]],
  groundNapM: 0.772,
  parts: [
  {
    vertices: [
      [-1.541,-2.734,-0.55],
      [-3.014,0.828,-0.55],
      [1.549,2.713,-0.55],
      [3.02,-0.851,-0.55],
      [-0.933,1.687,-0.55],
      [0.505,-1.889,-0.55],
      [3.02,-0.851,2.067],
      [1.549,2.713,2.107],
      [-0.933,1.687,2.679],
      [-3.014,0.828,2.075],
      [-1.541,-2.734,2.053],
      [0.505,-1.889,2.647],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [2,7,6],
      [6,3,2],
      [4,8,7],
      [7,2,4],
      [10,1,0],
      [1,10,9],
      [10,0,5],
      [5,11,10],
      [1,9,4],
      [8,4,9],
      [6,5,3],
      [5,6,11],
      [9,10,11],
      [11,8,9],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-100092555-amsterdam", "Pand 100092555 (Amsterdam)", "Pand 100092555 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
