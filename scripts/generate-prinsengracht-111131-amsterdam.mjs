// Prinsengracht 111–131 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167733",
  origin: [120958.98,487958.97],
  groundHeight: 43.599,
  groundSamplePoints: [[-20.8,11.58],[-20.096,12.838],[-21.505,10.321],[-19.884,11.067]],
  groundNapM: 0.609,
  parts: [
  {
    vertices: [
      [-20.117,7.903,-0.55],
      [-17.298,12.937,-0.55],
      [20.198,-8.003,-0.55],
      [17.415,-12.948,-0.55],
      [-10.246,2.493,-0.55],
      [-10.286,2.414,-0.55],
      [-19.876,8.333,-0.55],
      [-17.186,12.874,-0.55],
      [18.929,-10.259,-0.55],
      [-10.246,2.493,8.294],
      [17.415,-12.948,8.347],
      [-20.117,7.903,8.157],
      [-10.286,2.414,8.176],
      [18.929,-10.259,12.439],
      [20.198,-8.003,8.912],
      [-17.186,12.874,8.934],
      [-17.298,12.937,8.76],
      [-19.876,8.333,8.811],
      [-16.221,9.405,12.42],
    ],
    faces: [
      [6,1,7],
      [4,2,8],
      [8,3,4],
      [4,5,0],
      [4,6,7],
      [2,4,7],
      [6,4,0],
      [9,4,3],
      [3,10,9],
      [11,0,5],
      [5,12,11],
      [4,9,12],
      [12,5,4],
      [8,13,10],
      [10,3,8],
      [2,14,8],
      [13,8,14],
      [7,15,14],
      [14,2,7],
      [1,16,7],
      [15,7,16],
      [16,1,6],
      [6,17,16],
      [11,6,0],
      [6,11,17],
      [13,14,15],
      [15,18,13],
      [17,18,15],
      [15,16,17],
      [17,11,12],
      [9,10,13],
      [12,18,17],
      [18,12,9],
      [18,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-17.297,12.924],[-20.116,7.89]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.36,0.72],[4.44,6.18,0.58],[7.08,8.81,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.45,
    sill: true,
    ledge: 3.88,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-111131-amsterdam",
  name: "Prinsengracht 111–131",
  description: "De gevel aan de waterzijde is circa 5,77 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02012/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
