// Buiten Dommersstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176650",
  origin: [120903.64,488513.01],
  groundHeight: 44.989,
  groundSamplePoints: [[-7.134,6.553],[-7.847,5.786],[-6.422,7.32],[-7.904,7.268]],
  groundNapM: 1.999,
  parts: [
  {
    vertices: [
      [4.901,-7.227,-0.55],
      [-7.569,4.103,-0.55],
      [-4.72,7.172,-0.55],
      [1.382,1.561,-0.55],
      [7.575,-4.322,-0.55],
      [-0.556,-2.271,-0.55],
      [2.389,0.605,-0.55],
      [-6.274,5.499,-0.55],
      [-6.274,5.499,12.021],
      [-7.569,4.103,8.66],
      [-4.72,7.172,8.077],
      [1.382,1.561,8.176],
      [7.575,-4.322,2.944],
      [2.389,0.605,3.04],
      [4.901,-7.227,2.909],
      [-0.556,-2.271,3.007],
      [-0.556,-2.271,8.47],
      [0.852,-0.896,3.023],
      [0.852,-0.896,11.935],
      [2.389,0.605,8.231],
    ],
    faces: [
      [6,4,0],
      [7,5,1],
      [3,7,2],
      [5,3,6],
      [5,6,0],
      [3,5,7],
      [9,7,1],
      [7,9,8],
      [10,2,7],
      [7,8,10],
      [2,10,3],
      [11,3,10],
      [6,13,12],
      [12,4,6],
      [4,12,14],
      [14,0,4],
      [15,1,5],
      [15,16,9],
      [1,15,9],
      [16,15,17],
      [17,18,16],
      [14,5,0],
      [5,14,15],
      [19,17,13],
      [17,19,18],
      [3,11,13],
      [13,6,3],
      [19,13,11],
      [14,12,17],
      [17,15,14],
      [13,17,12],
      [16,8,9],
      [8,16,18],
      [11,10,18],
      [18,19,11],
      [8,18,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.72,7.169],[-7.57,4.1]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.96,0.72],[4.15,6.01,0.65],[7.02,8.88,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.52,
    sill: false,
    ledge: 3.48,
    top: {"center":2.09,"width":3.11,"peak":11.91,"eave":9.37,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-dommersstraat-15-amsterdam",
  name: "Buiten Dommersstraat 15 (Amsterdam)",
  description: "Buiten Dommersstraat 15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track07_Sphere_00033/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003035?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
