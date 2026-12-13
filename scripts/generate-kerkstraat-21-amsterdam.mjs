// Kerkstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172214",
  origin: [120776.51,486578.55],
  groundHeight: 44.127,
  groundSamplePoints: [[-6.757,-7.053],[-7.802,-5.987],[-5.713,-8.119],[-7.507,-7.788]],
  groundNapM: 1.137,
  parts: [
  {
    vertices: [
      [-3.485,-8.025,-0.55],
      [-7.641,-3.736,-0.55],
      [3.571,8.144,-0.55],
      [7.963,4.056,-0.55],
      [1.104,5.531,-0.55],
      [6.138,2.131,-0.55],
      [-5.605,-5.837,-0.55],
      [6.138,2.131,3.723],
      [7.963,4.056,3.641],
      [-3.485,-8.025,10.411],
      [6.138,2.131,11.326],
      [3.571,8.144,3.69],
      [3.631,2.172,3.789],
      [3.631,2.172,14.215],
      [-7.641,-3.736,10.748],
      [-5.605,-5.837,15.361],
      [3.151,2.811,15.503],
      [3.151,2.811,3.791],
      [1.104,5.531,3.8],
      [1.104,5.531,10.19],
    ],
    faces: [
      [5,2,3],
      [5,0,6],
      [6,1,4],
      [2,5,4],
      [5,6,4],
      [3,8,5],
      [7,5,8],
      [7,10,9],
      [0,5,7],
      [7,9,0],
      [2,11,8],
      [8,3,2],
      [12,13,10],
      [10,7,12],
      [14,1,6],
      [6,15,14],
      [9,6,0],
      [6,9,15],
      [18,19,17],
      [16,17,19],
      [11,2,4],
      [4,18,11],
      [18,4,1],
      [18,14,19],
      [14,18,1],
      [17,16,13],
      [13,12,17],
      [11,18,17],
      [7,8,17],
      [17,12,7],
      [11,17,8],
      [16,14,15],
      [14,16,19],
      [9,16,15],
      [13,9,10],
      [16,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.882,-3.976],[-3.704,-8.241]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.2,0.631],[5.28,7.64,0.58],[8.54,10.89,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 11.53,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-21-amsterdam",
  name: "Kerkstraat 21 (Amsterdam)",
  description: "Kerkstraat 21 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00158/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
