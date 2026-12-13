// Bloemstraat 40 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174033",
  origin: [120572.21,487503.1],
  groundHeight: 43.493,
  groundSamplePoints: [[2.67,-7.195],[4.012,-6.696],[1.328,-7.694],[3.036,-8.179]],
  groundNapM: 0.503,
  parts: [
  {
    vertices: [
      [-4.88,4.925,-0.55],
      [0.491,6.917,-0.55],
      [4.887,-4.942,-0.55],
      [4.772,-4.997,-0.55],
      [-2.018,-2.791,-0.55],
      [3.471,-1.121,-0.55],
      [2.313,-5.898,-0.55],
      [-0.48,-6.938,-0.55],
      [2.313,-5.898,14.029],
      [4.772,-4.997,9.269],
      [-4.88,4.925,9.173],
      [-2.018,-2.791,8.435],
      [-2.018,-2.791,9.092],
      [0.903,-1.902,13.828],
      [0.903,-1.902,8.971],
      [-1.67,-2.685,9.077],
      [0.491,6.917,8.949],
      [-0.48,-6.938,8.769],
      [4.887,-4.942,9.038],
      [3.471,-1.121,8.864],
      [3.471,-1.121,8.963],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,6,4],
      [6,7,4],
      [5,4,1],
      [6,5,3],
      [9,6,3],
      [6,9,8],
      [11,0,4],
      [11,12,10],
      [0,11,10],
      [14,15,13],
      [12,11,15],
      [0,10,16],
      [16,1,0],
      [17,7,6],
      [6,8,17],
      [18,3,2],
      [3,18,9],
      [19,20,18],
      [2,5,19],
      [19,18,2],
      [11,4,7],
      [7,17,11],
      [14,13,20],
      [20,19,14],
      [1,16,19],
      [19,5,1],
      [15,17,8],
      [8,13,15],
      [17,15,11],
      [9,18,20],
      [13,8,9],
      [9,20,13],
      [10,12,15],
      [19,16,14],
      [10,15,14],
      [10,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.484,-6.928],[4.884,-4.932]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.57,0.612],[4.65,6.52,0.58],[7.42,9.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.93,
    sill: true,
    ledge: 4.09,
    top: {"center":2.86,"width":4.65,"peak":13.77,"eave":9.78,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-40-amsterdam",
  name: "Bloemstraat 40 (Amsterdam)",
  description: "Bloemstraat 40 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01162/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
