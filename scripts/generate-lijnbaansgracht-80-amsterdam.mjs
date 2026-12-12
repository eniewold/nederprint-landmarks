// Lijnbaansgracht 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168025",
  origin: [120346.93,487682.77],
  groundHeight: 43.335,
  groundSamplePoints: [[-5.008,1.702],[-5.45,0.597],[-4.566,2.806],[-5.983,2.092]],
  groundNapM: 0.345,
  parts: [
  {
    vertices: [
      [-2.868,3.399,-0.55],
      [3.603,0.86,-0.55],
      [3.134,-0.469,-0.55],
      [5.03,-1.052,-0.55],
      [4.55,-2.898,-0.55],
      [-4.636,-1.019,-0.55],
      [-1.108,-1.741,-0.55],
      [0.365,2.13,-0.55],
      [0.365,2.13,12.776],
      [-2.868,3.399,9.591],
      [3.603,0.86,9.605],
      [-4.636,-1.019,9.562],
      [-1.108,-1.741,12.815],
      [3.134,-0.469,9.587],
      [5.03,-1.052,7.781],
      [4.55,-2.898,7.608],
    ],
    faces: [
      [0,6,5],
      [6,0,7],
      [7,1,2],
      [2,3,4],
      [2,6,7],
      [6,2,4],
      [0,9,7],
      [8,7,9],
      [7,8,10],
      [10,1,7],
      [11,0,5],
      [0,11,9],
      [11,5,6],
      [6,12,11],
      [1,10,13],
      [13,2,1],
      [2,13,14],
      [14,3,2],
      [3,14,15],
      [15,4,3],
      [15,6,4],
      [6,15,12],
      [9,11,12],
      [12,8,9],
      [13,10,8],
      [15,14,13],
      [8,12,13],
      [15,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.871,3.409],[-4.639,-1.009]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.4,0.72],[4.03,6.06,0.65],[7.07,9.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.01,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-80-amsterdam",
  name: "Lijnbaansgracht 80",
  description: "De gevel aan de waterzijde is circa 4,76 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01019/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
