// Pand 12177285 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012177285",
  origin: [121038.06,487808.13],
  groundHeight: 43.798,
  groundSamplePoints: [[-1.005,-1.876],[-1.63,-1.536],[-0.38,-2.216],[-1.507,-2.798]],
  groundNapM: 0.808,
  parts: [
  {
    vertices: [
      [-1.611,-0.003,-0.55],
      [-0.856,1.396,-0.55],
      [1.6,-0.023,-0.55],
      [0.889,-1.362,-0.55],
      [-1.227,-0.212,-0.55],
      [-0.534,1.209,-0.55],
      [-1.611,-0.003,12.485],
      [-1.227,-0.212,2.38],
      [-1.227,-0.212,11.947],
      [-0.534,1.209,2.32],
      [-0.534,1.209,11.872],
      [1.6,-0.023,2.289],
      [-0.856,1.396,12.328],
      [0.889,-1.362,2.347],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [9,10,7],
      [8,7,10],
      [5,9,11],
      [11,2,5],
      [12,1,0],
      [0,6,12],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [13,4,3],
      [4,13,7],
      [2,11,3],
      [13,3,11],
      [6,8,10],
      [10,12,6],
      [9,7,11],
      [13,11,7],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12177285-amsterdam", "Pand 12177285 (Amsterdam)", "Pand 12177285 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
