// Pand 12180255 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012180255",
  origin: [121465.57,486040.35],
  groundHeight: 43.734,
  groundSamplePoints: [[0.55,2.4],[-0.473,2.635],[1.573,2.164],[0.785,3.423]],
  groundNapM: 0.744,
  parts: [
  {
    vertices: [
      [1.792,-1.545,-0.55],
      [-2.299,-0.603,-0.55],
      [-1.799,1.569,-0.55],
      [2.292,0.626,-0.55],
      [-0.095,1.176,-0.55],
      [-0.508,-1.016,-0.55],
      [-0.095,1.176,2.44],
      [-1.799,1.569,1.241],
      [2.292,0.626,2.348],
      [-2.299,-0.603,1.222],
      [-0.508,-1.016,2.428],
      [1.792,-1.545,2.338],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,11],
      [11,0,3],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12180255-amsterdam", "Pand 12180255 (Amsterdam)", "Pand 12180255 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
