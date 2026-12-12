// Moerbeienstraat 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012126560",
  origin: [121854.5,491399.33],
  groundHeight: 44.266,
  groundSamplePoints: [[4.827,-1.322],[5.165,-0.098],[4.489,-2.546],[5.839,-1.601]],
  groundNapM: 1.276,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.832,3.441,-0.55],
      [4.202,1.5,-0.55],
      [2.851,-3.396,-0.55],
      [-3.857,-1.567,-0.55],
      [-3.802,-1.326,-0.55],
      [-4.127,-1.247,-0.55],
      [2.851,-3.396,7.124],
      [4.202,1.5,7.051],
      [-4.127,-1.247,7.13],
      [-3.802,-1.326,7.129],
      [-3.857,-1.567,7.132],
      [-2.832,3.441,7.06],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [1,7,2],
      [6,2,7],
      [9,5,4],
      [5,9,8],
      [9,4,3],
      [3,10,9],
      [11,0,5],
      [5,8,11],
      [6,3,2],
      [3,6,10],
      [0,11,7],
      [7,1,0],
      [10,6,9],
      [11,8,9],
      [7,9,6],
      [7,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.85,-3.41],[4.202,1.485]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.24,0.72],[4.43,6.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.03,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "moerbeienstraat-13-amsterdam",
  name: "Moerbeienstraat 13",
  description: "De gevel aan de waterzijde is circa 5,08 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000293/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
