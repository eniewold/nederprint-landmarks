// Blauwburgwal 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180430",
  origin: [121191.2,487729.95],
  groundHeight: 44.171,
  groundSamplePoints: [[2.367,3.507],[1.709,3.951],[3.026,3.062],[2.954,4.377]],
  groundNapM: 1.181,
  parts: [
  {
    vertices: [
      [-0.289,-3.296,-0.55],
      [-2.924,-1.52,-0.55],
      [0.297,3.26,-0.55],
      [2.932,1.484,-0.55],
      [1.325,2.567,-0.55],
      [-1.87,-2.23,-0.55],
      [1.325,2.567,15.347],
      [0.297,3.26,13.277],
      [2.932,1.484,12.427],
      [-2.924,-1.52,13.187],
      [-1.87,-2.23,15.311],
      [-0.289,-3.296,12.438],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.93,1.499],[0.295,3.276]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.71,0.72],[4.79,6.91,0.58],[7.81,9.93,0.58],[10.83,12.95,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.59,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "blauwburgwal-3-amsterdam",
  name: "Blauwburgwal 3",
  description: "De gevel aan de waterzijde is circa 3,18 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01348/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
