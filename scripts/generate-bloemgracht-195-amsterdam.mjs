// Bloemgracht 195 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174644",
  origin: [120266.09,487434.87],
  groundHeight: 44.221,
  groundSamplePoints: [[-2.578,6.785],[-1.167,7.308],[-3.989,6.261],[-2.943,7.769]],
  groundNapM: 1.231,
  parts: [
  {
    vertices: [
      [-4.926,4.463,-0.55],
      [0.718,6.556,-0.55],
      [4.261,-2.997,-0.55],
      [3.277,-3.363,-0.55],
      [4.287,-6.081,-0.55],
      [1.464,-7.128,-0.55],
      [0.455,-4.41,-0.55],
      [-1.383,-5.092,-0.55],
      [-1.703,-4.23,-0.55],
      [0.718,6.556,16.295],
      [-4.926,4.463,16.317],
      [-1.703,-4.23,13.826],
      [-1.703,-4.23,16.472],
      [3.277,-3.363,16.469],
      [3.277,-3.363,13.842],
      [4.261,-2.997,16.465],
      [-1.383,-5.092,13.851],
      [0.455,-4.41,13.847],
      [1.464,-7.128,13.926],
      [4.287,-6.081,13.921],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,8],
      [1,8,0],
      [3,5,6],
      [1,6,8],
      [1,3,6],
      [0,10,9],
      [9,1,0],
      [11,0,8],
      [11,12,10],
      [0,11,10],
      [14,3,2],
      [14,15,13],
      [15,14,2],
      [1,9,2],
      [15,2,9],
      [11,8,7],
      [7,16,11],
      [17,7,6],
      [7,17,16],
      [17,6,5],
      [5,18,17],
      [12,11,14],
      [14,13,12],
      [19,5,4],
      [5,19,18],
      [3,14,4],
      [19,4,14],
      [9,10,12],
      [13,15,9],
      [9,12,13],
      [17,18,14],
      [11,16,17],
      [19,14,18],
      [14,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.714,6.566],[-4.931,4.472]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.56,0.72],[4.64,6.71,0.58],[7.61,9.68,0.58],[10.58,12.65,0.58],[13.55,15.63,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.27,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-195-amsterdam",
  name: "Bloemgracht 195",
  description: "De gevel aan de waterzijde is circa 6,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01089/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
