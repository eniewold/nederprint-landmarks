// Oudeschans 40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182091",
  origin: [122063.16,487161.8],
  groundHeight: 44.683,
  groundSamplePoints: [[5.447,-6.249],[6.411,-5.559],[4.484,-6.939],[6.059,-7.102]],
  groundNapM: 1.693,
  parts: [
  {
    vertices: [
      [2.734,-6.532,-0.55],
      [-6.99,2.832,-0.55],
      [-3.182,6.789,-0.55],
      [2.109,1.778,-0.55],
      [6.649,-2.401,-0.55],
      [6.588,-3.771,-0.55],
      [2.769,-6.45,-0.55],
      [-6.99,2.832,14.093],
      [2.734,-6.532,14.012],
      [2.769,-6.45,14.012],
      [6.588,-3.771,13.981],
      [6.649,-2.401,13.98],
      [-3.182,6.789,14.062],
      [2.109,1.778,14.018],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [1,6,0],
      [4,6,3],
      [1,3,6],
      [8,1,0],
      [1,8,7],
      [6,9,8],
      [8,0,6],
      [10,6,5],
      [6,10,9],
      [4,11,5],
      [10,5,11],
      [12,2,1],
      [1,7,12],
      [2,12,13],
      [13,3,2],
      [3,13,11],
      [11,4,3],
      [9,10,11],
      [7,8,9],
      [13,12,7],
      [9,11,13],
      [13,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.734,-6.531],[6.589,-3.771]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.83,0.72],[4.91,7.11,0.58],[8.01,10.21,0.58],[11.11,13.31,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.95,
    sill: true,
    ledge: 4.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudeschans-40-amsterdam",
  name: "Oudeschans 40",
  description: "De gevel aan de waterzijde is circa 4,74 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01001/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
