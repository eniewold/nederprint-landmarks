// Bloemgracht 169 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174834",
  origin: [120324.59,487458.92],
  groundHeight: 43.264,
  groundSamplePoints: [[-1.688,4.676],[-2.908,4.213],[-0.469,5.139],[-2.061,5.657]],
  groundNapM: 0.274,
  parts: [
  {
    vertices: [
      [-3.644,2.478,-0.55],
      [1.235,4.33,-0.55],
      [3.598,-2.578,-0.55],
      [-1.154,-4.347,-0.55],
      [1.235,4.33,14.541],
      [-3.644,2.478,14.594],
      [3.598,-2.578,14.361],
      [-1.154,-4.347,14.414],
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
    line: [[1.23,4.339],[-3.649,2.488]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.74,0.72],[3.93,5.65,0.65],[6.66,8.39,0.65],[9.4,11.13,0.65],[12.14,13.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.51,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-169-amsterdam",
  name: "Bloemgracht 169",
  description: "De gevel aan de waterzijde is circa 5,22 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01102/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
