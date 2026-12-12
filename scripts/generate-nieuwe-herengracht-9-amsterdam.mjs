// Nieuwe Herengracht 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182269",
  origin: [121969.44,486595.98],
  groundHeight: 44.101,
  groundSamplePoints: [[2.576,-8.58],[3.897,-8.201],[1.254,-8.959],[2.865,-9.59]],
  groundNapM: 1.111,
  parts: [
  {
    vertices: [
      [4.848,-6.537,-0.55],
      [-0.439,-8.052,-0.55],
      [-4.822,6.489,-0.55],
      [0.409,8.066,-0.55],
      [1.124,5.712,-0.55],
      [-3.844,3.247,-0.55],
      [4.493,-5.371,-0.55],
      [-0.789,-6.89,-0.55],
      [0.409,8.066,6.062],
      [-4.822,6.489,6.041],
      [-3.844,3.247,6.895],
      [-3.06,3.429,10.078],
      [-3.06,3.429,6.911],
      [-3.844,3.247,10.078],
      [1.124,5.712,6.682],
      [4.493,-5.371,10.226],
      [1.124,5.712,10.058],
      [-0.789,-6.89,10.903],
      [-0.789,-6.89,10.231],
      [-0.439,-8.052,10.957],
      [4.848,-6.537,10.94],
      [4.493,-5.371,10.885],
    ],
    faces: [
      [6,0,1],
      [4,2,3],
      [7,6,1],
      [2,4,5],
      [5,6,7],
      [6,5,4],
      [2,9,3],
      [8,3,9],
      [9,2,5],
      [5,10,9],
      [10,13,12],
      [11,12,13],
      [3,8,4],
      [14,4,8],
      [14,16,15],
      [6,4,14],
      [14,15,6],
      [18,7,1],
      [18,19,17],
      [19,18,1],
      [20,1,0],
      [1,20,19],
      [12,11,16],
      [16,14,12],
      [18,17,21],
      [21,15,18],
      [10,5,7],
      [10,18,13],
      [18,10,7],
      [15,21,20],
      [0,6,15],
      [15,20,0],
      [9,10,12],
      [14,8,12],
      [9,12,8],
      [15,16,11],
      [13,18,11],
      [15,11,18],
      [17,19,21],
      [20,21,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.439,-8.04],[4.847,-6.525]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.42,0.72],[4.61,6.92,0.65],[7.93,10.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.89,
    sill: false,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-herengracht-9-amsterdam",
  name: "Nieuwe Herengracht 9",
  description: "De gevel aan de waterzijde is circa 5,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02449/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
