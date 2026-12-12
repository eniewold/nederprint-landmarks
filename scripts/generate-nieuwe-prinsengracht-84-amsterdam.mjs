// Nieuwe Prinsengracht 84 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180941",
  origin: [122437.99,486309.43],
  groundHeight: 43.831,
  groundSamplePoints: [[-2.401,8.17],[-1.201,8.523],[-3.601,7.818],[-2.696,9.178]],
  groundNapM: 0.841,
  parts: [
  {
    vertices: [
      [-4.423,6.173,-0.55],
      [0.376,7.583,-0.55],
      [4.411,-6.165,-0.55],
      [-0.389,-7.574,-0.55],
      [0.376,7.583,16.671],
      [-4.423,6.173,16.694],
      [4.411,-6.165,15.848],
      [-0.389,-7.574,15.872],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.38,7.58],[-4.42,6.17]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.65,0.72],[4.73,6.86,0.58],[7.76,9.9,0.58],[10.8,12.94,0.58],[13.84,15.98,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.62,
    sill: true,
    ledge: 4.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-84-amsterdam",
  name: "Nieuwe Prinsengracht 84",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02516/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
