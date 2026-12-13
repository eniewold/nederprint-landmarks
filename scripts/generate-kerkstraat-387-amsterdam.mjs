// Kerkstraat 387 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172020",
  origin: [121751.25,486242.62],
  groundHeight: 44.668,
  groundSamplePoints: [[1.87,-6.564],[2.891,-6.258],[0.848,-6.871],[2.171,-7.57]],
  groundNapM: 1.678,
  parts: [
  {
    vertices: [
      [3.524,-4.658,-0.55],
      [-0.561,-5.884,-0.55],
      [-3.48,4.833,-0.55],
      [0.492,5.848,-0.55],
      [-3.418,4.603,-0.55],
      [0.146,5.759,-0.55],
      [2.507,-4.963,-0.55],
      [-0.074,-5.737,-0.55],
      [3.524,-4.658,9.822],
      [0.492,5.848,9.8],
      [0.146,5.759,10.273],
      [-3.418,4.603,10.103],
      [-0.561,-5.884,9.506],
      [2.507,-4.963,11.234],
      [2.507,-4.963,10.227],
      [2.425,-4.554,11.188],
      [-3.48,4.833,9.992],
      [-0.074,-5.737,10.137],
      [-3.418,4.603,10.519],
      [-3.158,4.711,10.451],
      [-1.224,4.274,12.573],
      [1.389,-4.297,12.414],
    ],
    faces: [
      [5,4,2],
      [5,3,0],
      [4,6,7],
      [4,7,1],
      [6,5,0],
      [4,5,6],
      [3,9,0],
      [8,0,9],
      [5,10,9],
      [9,3,5],
      [12,4,1],
      [4,12,11],
      [8,6,0],
      [14,8,13],
      [6,8,14],
      [14,13,15],
      [2,16,5],
      [10,5,16],
      [12,1,7],
      [7,17,12],
      [17,7,6],
      [6,14,17],
      [18,11,19],
      [16,2,4],
      [11,18,16],
      [16,4,11],
      [8,9,20],
      [15,13,8],
      [20,21,15],
      [10,20,9],
      [20,15,8],
      [11,21,20],
      [20,19,11],
      [21,12,17],
      [12,21,11],
      [20,10,19],
      [16,18,19],
      [16,19,10],
      [15,17,14],
      [17,15,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.561,-5.884],[3.524,-4.658]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.79,0.72],[4.87,6.91,0.58],[7.81,9.84,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.48,
    sill: true,
    ledge: 4.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-387-amsterdam",
  name: "Kerkstraat 387 (Amsterdam)",
  description: "Kerkstraat 387 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01327/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
