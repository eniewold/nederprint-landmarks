// Reguliersgracht 95 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177837",
  origin: [121570.81,485986.38],
  groundHeight: 43.506,
  groundSamplePoints: [[-5.186,-0.127],[-5.224,0.949],[-5.147,-1.203],[-6.235,-0.164]],
  groundNapM: 0.516,
  parts: [
  {
    vertices: [
      [3.908,-2.064,-0.55],
      [-3.76,-2.218,-0.55],
      [-3.914,2.086,-0.55],
      [3.754,2.243,-0.55],
      [3.785,1.388,-0.55],
      [3.879,-1.268,-0.55],
      [-3.791,-1.371,-0.55],
      [-3.904,1.827,-0.55],
      [-3.914,2.086,10.096],
      [-3.904,1.827,10.776],
      [-3.791,-1.371,10.733],
      [3.754,2.243,10.066],
      [-3.76,-2.218,9.932],
      [3.908,-2.064,10.035],
      [3.879,-1.268,12.279],
      [-3.047,-1.361,12.315],
      [-3.047,-1.361,12.255],
      [-3.791,-1.371,12.319],
      [-3.039,-0.794,12.32],
      [3.785,1.388,12.303],
      [-3.116,1.244,12.339],
    ],
    faces: [
      [5,0,1],
      [4,6,7],
      [7,2,3],
      [6,4,5],
      [6,5,1],
      [4,7,3],
      [8,2,7],
      [7,9,8],
      [10,7,6],
      [7,10,9],
      [2,8,11],
      [11,3,2],
      [12,1,0],
      [0,13,12],
      [5,14,13],
      [13,0,5],
      [10,17,16],
      [15,16,17],
      [16,15,18],
      [12,6,1],
      [10,12,17],
      [6,12,10],
      [4,19,14],
      [14,5,4],
      [3,11,4],
      [19,4,11],
      [9,18,20],
      [18,9,10],
      [18,10,16],
      [19,20,18],
      [15,14,18],
      [19,18,14],
      [9,20,8],
      [11,8,20],
      [19,11,20],
      [15,17,12],
      [15,13,14],
      [13,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.913,2.073],[-3.76,-2.231]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.68,4.32,0.72],[4.97,7.29,0.58],[8.19,10.51,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.43,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-95-amsterdam",
  name: "Reguliersgracht 95",
  description: "De gevel aan de waterzijde is circa 4,31 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00716/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
