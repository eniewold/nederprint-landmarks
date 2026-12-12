// Mauritskade 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147310",
  origin: [122614.53,485953.91],
  groundHeight: 43.636,
  groundSamplePoints: [[-7.37,1.928],[-6.083,4.111],[-8.656,-0.255],[-8.274,2.461]],
  groundNapM: 0.646,
  parts: [
  {
    vertices: [
      [6.421,-0.969,-0.55],
      [1.549,-9.159,-0.55],
      [-8.782,-3.123,-0.55],
      [-3.637,5.608,-0.55],
      [-3.548,5.556,-0.55],
      [-0.602,9.459,-0.55],
      [8.81,2.243,-0.55],
      [8.192,1.475,-0.55],
      [7.733,0.876,-0.55],
      [6.991,-0.139,-0.55],
      [1.549,-9.159,15.745],
      [6.421,-0.969,15.744],
      [-8.782,-3.123,15.608],
      [6.991,-0.139,15.744],
      [-3.548,5.556,15.607],
      [-3.637,5.608,15.606],
      [7.733,0.876,15.746],
      [8.192,1.475,15.747],
      [8.81,2.243,15.748],
      [-0.602,9.459,15.613],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [7,5,6],
      [4,0,2],
      [8,5,7],
      [0,4,9],
      [5,8,4],
      [9,4,8],
      [0,11,1],
      [10,1,11],
      [12,2,1],
      [1,10,12],
      [13,11,9],
      [0,9,11],
      [3,15,4],
      [14,4,15],
      [15,3,2],
      [2,12,15],
      [8,16,13],
      [13,9,8],
      [6,18,17],
      [17,7,6],
      [7,17,16],
      [16,8,7],
      [14,5,4],
      [5,14,19],
      [5,19,6],
      [18,6,19],
      [12,10,11],
      [14,15,12],
      [18,19,17],
      [12,11,14],
      [17,19,16],
      [13,14,11],
      [14,16,19],
      [16,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.599,9.459],[-8.779,-3.123]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,3.23,0.72],[4.42,6.36,0.65],[7.37,9.31,0.65],[10.32,12.26,0.65],[13.27,15.21,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.57,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-15-amsterdam",
  name: "Mauritskade 15",
  description: "De gevel aan de waterzijde is circa 15,01 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-20_10-43-25_01955/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
