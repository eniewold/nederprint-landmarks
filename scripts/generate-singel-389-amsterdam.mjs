// Singel 389 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177204",
  origin: [121023.05,486877.06],
  groundHeight: 44.336,
  groundSamplePoints: [[-5.88,-2.269],[-6.358,-1.597],[-5.403,-2.94],[-6.736,-2.877]],
  groundNapM: 1.346,
  parts: [
  {
    vertices: [
      [4.675,2.729,-0.55],
      [5.597,0.358,-0.55],
      [-3.825,-2.845,-0.55],
      [-5.735,-0.16,-0.55],
      [-4.815,-1.454,-0.55],
      [5.035,1.802,-0.55],
      [5.035,1.802,9.404],
      [4.675,2.729,8.09],
      [5.597,0.358,8.211],
      [-5.735,-0.16,7.572],
      [-4.815,-1.454,9.574],
      [-3.825,-2.845,8.309],
    ],
    faces: [
      [0,4,3],
      [2,0,5],
      [5,1,2],
      [0,2,4],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [3,9,0],
      [7,0,9],
      [9,3,4],
      [4,10,9],
      [8,2,1],
      [2,8,11],
      [11,4,2],
      [4,11,10],
      [11,8,6],
      [6,10,11],
      [7,9,10],
      [10,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.735,-0.143],[-3.825,-2.83]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.21,0.72],[4.29,5.72,0.58],[6.62,8.06,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.42,
    sill: true,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-389-amsterdam",
  name: "Singel 389",
  description: "De gevel aan de waterzijde is circa 3,3 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01372/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
