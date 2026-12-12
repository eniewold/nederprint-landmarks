// Prinsengracht 782 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178520",
  origin: [121672.6,486087.32],
  groundHeight: 43.655,
  groundSamplePoints: [[-2.182,6.932],[-1.16,7.239],[-3.203,6.624],[-2.484,7.937]],
  groundNapM: 0.665,
  parts: [
  {
    vertices: [
      [-3.836,5.026,-0.55],
      [0.251,6.256,-0.55],
      [3.931,-6.168,-0.55],
      [1.851,-6.762,-0.55],
      [1.088,-4.355,-0.55],
      [-0.867,-4.918,-0.55],
      [0.251,6.256,15.257],
      [-3.836,5.026,15.219],
      [-0.867,-4.918,15.103],
      [1.088,-4.355,15.121],
      [1.851,-6.762,15.093],
      [3.931,-6.168,15.112],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [0,8,7],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.251,6.254],[-3.836,5.024]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.89,0.72],[5.08,7.66,0.65],[8.67,11.24,0.65],[11.69,14.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.18,
    sill: false,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-782-amsterdam",
  name: "Prinsengracht 782",
  description: "De gevel aan de waterzijde is circa 4,27 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01366/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
