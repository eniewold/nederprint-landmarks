// Louvrelaan 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101878",
  origin: [117050.44,486855.29],
  groundHeight: 42.59,
  groundSamplePoints: [[0.082,-6.28],[1.513,-6.263]],
  groundNapM: -0.4,
  parts: [
  {
    vertices: [
      [2.795,4.951,-0.55],
      [2.929,-4.911,-0.55],
      [-2.795,-4.978,-0.55],
      [-2.909,4.884,-0.55],
      [2.929,-4.911,8.203],
      [2.795,4.951,8.215],
      [-2.795,-4.978,8.233],
      [-2.909,4.884,8.245],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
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
    line: [[2.794,4.965],[-2.91,4.898]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.51,0.72],[3.7,5.12,0.65],[6.13,7.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.18,
    sill: false,
    ledge: 3.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-48-amsterdam",
  name: "Louvrelaan 48",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00791/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
