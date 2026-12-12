// Sarphatikade 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182891",
  origin: [121989.32,485796.42],
  groundHeight: 44.096,
  groundSamplePoints: [[2.84,-9.122],[4.277,-8.675],[1.403,-9.57],[3.152,-10.125]],
  groundNapM: 1.106,
  parts: [
  {
    vertices: [
      [5.313,-6.951,-0.55],
      [-0.436,-8.74,-0.55],
      [-5.324,6.933,-0.55],
      [0.43,8.707,-0.55],
      [1.155,6.382,-0.55],
      [-4.468,4.187,-0.55],
      [-4.863,5.454,-0.55],
      [0.43,8.707,1.34],
      [-5.324,6.933,1.363],
      [0.383,6.08,9.434],
      [0.383,6.08,1.355],
      [-1.255,7.278,1.351],
      [-1.255,7.278,9.46],
      [0.383,6.08,16.133],
      [-4.468,4.187,9.452],
      [-4.468,4.187,16.001],
      [1.155,6.382,16.154],
      [1.155,6.382,1.351],
      [-0.436,-8.74,15.792],
      [5.313,-6.951,15.938],
      [-4.863,5.454,2.001],
      [-4.863,5.454,9.469],
    ],
    faces: [
      [5,0,1],
      [4,6,3],
      [6,2,3],
      [0,5,4],
      [6,4,5],
      [2,8,7],
      [7,3,2],
      [11,12,9],
      [9,10,11],
      [14,15,9],
      [13,9,15],
      [9,13,16],
      [17,10,9],
      [9,16,17],
      [3,7,4],
      [17,4,7],
      [18,1,0],
      [0,19,18],
      [14,5,1],
      [14,18,15],
      [18,14,1],
      [20,21,12],
      [12,11,20],
      [20,6,5],
      [20,14,21],
      [14,20,5],
      [17,16,19],
      [0,4,17],
      [17,19,0],
      [8,2,6],
      [6,20,8],
      [9,12,14],
      [21,14,12],
      [15,18,19],
      [19,16,13],
      [13,15,19],
      [10,17,7],
      [8,20,11],
      [11,10,7],
      [7,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.435,-8.728],[5.313,-6.939]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.44,0.72],[4.52,6.5,0.58],[7.4,9.38,0.58],[10.28,12.26,0.58],[13.16,15.15,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.79,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "sarphatikade-18-amsterdam",
  name: "Sarphatikade 18",
  description: "De gevel aan de waterzijde is circa 6,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03916/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
