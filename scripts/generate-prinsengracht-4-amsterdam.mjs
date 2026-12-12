// Prinsengracht 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177429",
  origin: [121004.04,488178.79],
  groundHeight: 44.46,
  groundSamplePoints: [[4.373,-2.447],[4.02,-3.081],[4.727,-1.812],[5.291,-2.958]],
  groundNapM: 1.47,
  parts: [
  {
    vertices: [
      [3.901,-0.509,-0.55],
      [2.487,-3.048,-0.55],
      [-4.159,0.73,-0.55],
      [-2.177,2.946,-0.55],
      [-3.143,1.866,-0.55],
      [3.261,-1.657,-0.55],
      [-2.177,2.946,13.341],
      [-3.143,1.866,15.763],
      [-4.159,0.73,13.156],
      [2.487,-3.048,12.913],
      [3.901,-0.509,13.461],
      [3.261,-1.657,15.712],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [6,3,4],
      [4,7,6],
      [9,2,1],
      [2,9,8],
      [8,4,2],
      [4,8,7],
      [3,6,0],
      [10,0,6],
      [0,10,5],
      [11,5,10],
      [5,11,9],
      [9,1,5],
      [6,7,11],
      [11,10,6],
      [9,11,7],
      [7,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.487,-3.059],[3.901,-0.521]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.9,0.72],[4.98,7.24,0.58],[8.14,10.39,0.58],[11.29,13.54,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.18,
    sill: true,
    ledge: 4.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-4-amsterdam",
  name: "Prinsengracht 4",
  description: "De gevel aan de waterzijde is circa 2,91 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01831/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
