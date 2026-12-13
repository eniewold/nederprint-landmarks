// Pand 12253346 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012253346",
  origin: [120874.61,487480.83],
  groundHeight: 44.983,
  groundSamplePoints: [[3.198,-0.487],[2.97,-2.19],[3.427,1.216],[4.239,-0.627]],
  groundNapM: 1.993,
  parts: [
  {
    vertices: [
      [-2.105,2.356,-0.55],
      [-1.857,4.204,-0.55],
      [2.317,3.106,-0.55],
      [1.403,-3.705,-0.55],
      [-2.842,-3.135,-0.55],
      [-2.539,-0.878,-0.55],
      [-0.806,-1.11,-0.55],
      [-0.371,2.122,-0.55],
      [1.403,-3.705,2.299],
      [2.317,3.106,2.319],
      [-0.371,2.122,2.304],
      [-0.806,-1.11,2.295],
      [-2.539,-0.878,2.287],
      [-2.842,-3.135,2.28],
      [-1.857,4.204,2.302],
      [-2.105,2.356,2.296],
    ],
    faces: [
      [7,1,2],
      [6,4,5],
      [1,7,0],
      [4,6,3],
      [6,7,2],
      [2,3,6],
      [2,9,8],
      [8,3,2],
      [11,7,6],
      [7,11,10],
      [5,12,6],
      [11,6,12],
      [13,5,4],
      [5,13,12],
      [13,4,3],
      [3,8,13],
      [1,14,2],
      [9,2,14],
      [15,0,7],
      [7,10,15],
      [15,1,0],
      [1,15,14],
      [12,13,11],
      [14,15,10],
      [8,11,13],
      [9,14,10],
      [11,8,9],
      [9,10,11],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12253346-amsterdam", "Pand 12253346 (Amsterdam)", "Pand 12253346 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
