// Nicolaas Witsenkade 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177751",
  origin: [121604.2,485713.69],
  groundHeight: 43.721,
  groundSamplePoints: [[-0.68,-9.025],[0.874,-9.191],[-2.234,-8.859],[-0.792,-10.069]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [-3.645,-7.363,-0.55],
      [-2.054,9.852,-0.55],
      [1.127,9.525,-0.55],
      [0.72,4.827,-0.55],
      [4.046,4.493,-0.55],
      [2.572,-8.027,-0.55],
      [0.795,4.82,-0.55],
      [-2.477,5.272,-0.55],
      [4.046,4.493,19.444],
      [0.795,4.82,16.331],
      [0.795,4.82,19.465],
      [0.72,4.827,16.332],
      [1.127,9.525,16.285],
      [-2.054,9.852,16.291],
      [-2.477,5.272,16.336],
      [0.803,4.731,16.332],
      [0.803,4.731,19.467],
      [-2.477,5.272,19.483],
      [-3.645,-7.363,19.78],
      [2.572,-8.027,19.741],
    ],
    faces: [
      [5,6,4],
      [3,5,0],
      [7,1,2],
      [5,3,6],
      [3,7,2],
      [7,3,0],
      [9,10,8],
      [4,6,9],
      [9,8,4],
      [2,12,3],
      [11,3,12],
      [1,13,12],
      [12,2,1],
      [13,1,7],
      [7,14,13],
      [3,11,9],
      [9,6,3],
      [10,9,15],
      [15,16,10],
      [14,17,16],
      [16,15,14],
      [14,7,0],
      [14,18,17],
      [18,14,0],
      [19,0,5],
      [0,19,18],
      [4,8,5],
      [19,5,8],
      [12,13,14],
      [15,9,11],
      [11,12,14],
      [14,15,11],
      [17,18,16],
      [8,10,16],
      [19,16,18],
      [19,8,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.645,-7.351],[2.571,-8.015]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.61,0.72],[4.69,6.84,0.58],[7.74,9.9,0.58],[10.8,12.95,0.58],[13.85,16.01,0.58],[16.91,19.06,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 19.7,
    sill: true,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-35-amsterdam",
  name: "Nicolaas Witsenkade 35",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01208/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
