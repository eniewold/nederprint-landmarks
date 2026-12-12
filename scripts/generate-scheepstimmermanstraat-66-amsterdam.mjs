// Scheepstimmermanstraat 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012102801",
  origin: [125205.74,487236.04],
  groundHeight: 44.402,
  groundSamplePoints: [[-3.147,-4.612],[4.518,-3.269]],
  groundNapM: 1.412,
  parts: [
  {
    vertices: [
      [-3.884,7.432,-0.55],
      [1.119,8.31,-0.55],
      [3.876,-7.45,-0.55],
      [-1.129,-8.329,-0.55],
      [3.441,-4.964,-0.55],
      [-0.94,-8.294,-0.55],
      [1.119,8.31,9.685],
      [-3.884,7.432,9.843],
      [-0.94,-8.294,9.835],
      [-0.94,-8.294,7.066],
      [0.553,-4.781,7.089],
      [0.553,-4.781,9.771],
      [3.876,-7.45,6.995],
      [-1.129,-8.329,9.841],
      [3.441,-4.964,9.683],
      [3.441,-4.964,7.037],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [4,3,0],
      [3,4,5],
      [0,7,6],
      [6,1,0],
      [10,11,9],
      [8,9,11],
      [12,5,2],
      [5,12,9],
      [13,0,3],
      [0,13,7],
      [1,6,15],
      [15,4,1],
      [14,15,6],
      [14,10,15],
      [10,14,11],
      [4,15,12],
      [12,2,4],
      [9,3,5],
      [9,8,13],
      [3,9,13],
      [10,9,12],
      [12,15,10],
      [6,7,11],
      [11,14,6],
      [13,8,11],
      [13,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.128,-8.32],[3.877,-7.442]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.98,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepstimmermanstraat-66-amsterdam",
  name: "Scheepstimmermanstraat 66",
  description: "De gevel aan de waterzijde is circa 5,08 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001487/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
