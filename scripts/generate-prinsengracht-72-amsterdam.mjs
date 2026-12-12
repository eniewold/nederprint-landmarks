// Prinsengracht 72 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173305",
  origin: [120827.37,487868.46],
  groundHeight: 43.439,
  groundSamplePoints: [[2.919,-5.352],[3.616,-4.135],[2.222,-6.569],[3.83,-5.874]],
  groundNapM: 0.449,
  parts: [
  {
    vertices: [
      [-3.548,4.243,-0.55],
      [0.47,5.533,-0.55],
      [3.143,-2.24,-0.55],
      [0.355,-7.11,-0.55],
      [-1.569,4.878,-0.55],
      [1.76,-4.655,-0.55],
      [0.47,5.533,13.082],
      [-1.569,4.878,16.681],
      [3.143,-2.24,13.206],
      [-3.548,4.243,13.093],
      [0.355,-7.11,13.08],
      [1.76,-4.655,16.753],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [0,4,2],
      [2,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,2],
      [8,2,6],
      [10,0,3],
      [0,10,9],
      [5,11,10],
      [10,3,5],
      [0,9,4],
      [7,4,9],
      [2,8,5],
      [11,5,8],
      [11,7,9],
      [9,10,11],
      [8,6,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.354,-7.116],[3.141,-2.247]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.89,0.72],[4.97,7.22,0.58],[8.12,10.37,0.58],[11.27,13.52,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.16,
    sill: true,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-72-amsterdam",
  name: "Prinsengracht 72",
  description: "De gevel aan de waterzijde is circa 5,61 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01904/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
