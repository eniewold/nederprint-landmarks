// Prinsengracht 168 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571486",
  origin: [120642.79,487536.8],
  groundHeight: 43.388,
  groundSamplePoints: [[10.445,3.253],[10.381,1.665],[10.51,4.842],[11.495,3.211]],
  groundNapM: 0.398,
  parts: [
  {
    vertices: [
      [-10.091,-0.669,-0.55],
      [9.228,6.495,-0.55],
      [9.198,6.424,-0.55],
      [8.968,0.139,-0.55],
      [-2.261,-4.025,-0.55],
      [-8.052,-6.171,-0.55],
      [9.086,3.355,-0.55],
      [-9.111,-3.312,-0.55],
      [-8.052,-6.171,12.306],
      [-2.261,-4.025,12.344],
      [-9.111,-3.312,16.985],
      [8.968,0.139,12.42],
      [9.086,3.355,16.993],
      [9.198,6.424,12.692],
      [9.228,6.495,12.606],
      [-10.091,-0.669,12.718],
    ],
    faces: [
      [4,6,3],
      [7,4,5],
      [2,0,1],
      [4,2,6],
      [4,0,2],
      [0,4,7],
      [8,5,4],
      [4,9,8],
      [8,7,5],
      [7,8,10],
      [9,4,3],
      [3,11,9],
      [6,12,11],
      [11,3,6],
      [1,14,2],
      [13,2,14],
      [0,15,14],
      [14,1,0],
      [15,0,7],
      [7,10,15],
      [2,13,6],
      [12,6,13],
      [9,10,8],
      [12,9,11],
      [10,9,12],
      [15,10,13],
      [13,14,15],
      [12,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.967,0.131],[9.226,6.486]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.17,0.72],[4.36,6.49,0.65],[7.5,9.63,0.65],[10.64,12.77,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 13.41,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-168-amsterdam",
  name: "Prinsengracht 168",
  description: "De gevel aan de waterzijde is circa 6,36 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03133/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
