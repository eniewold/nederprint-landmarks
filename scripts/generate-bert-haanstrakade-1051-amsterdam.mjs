// Bert Haanstrakade 1051 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241373",
  origin: [129032.58,485267.15],
  groundHeight: 45.542,
  groundSamplePoints: [[-4.672,-4.202],[-5.865,-3.163],[-3.478,-5.241],[-5.361,-4.994]],
  groundNapM: 2.552,
  parts: [
  {
    vertices: [
      [5.008,2.101,-0.55],
      [6.034,0.876,-0.55],
      [0.023,-6.05,-0.55],
      [-1.398,-5.265,-0.55],
      [-6.153,-1.127,-0.55],
      [-6.065,-1.032,-0.55],
      [0.234,6.255,-0.55],
      [-1.398,-5.265,7.088],
      [0.023,-6.05,7.088],
      [0.234,6.255,7.094],
      [-6.065,-1.032,7.089],
      [-6.153,-1.127,7.089],
      [6.034,0.876,7.092],
      [5.008,2.101,7.093],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,0],
      [3,0,2],
      [3,5,0],
      [7,3,2],
      [2,8,7],
      [10,6,5],
      [6,10,9],
      [10,5,4],
      [4,11,10],
      [0,13,12],
      [12,1,0],
      [1,12,8],
      [8,2,1],
      [6,9,13],
      [13,0,6],
      [7,4,3],
      [4,7,11],
      [13,9,10],
      [8,12,13],
      [11,7,10],
      [13,10,7],
      [8,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.173,-1.106],[0.023,-6.046]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.05,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "bert-haanstrakade-1051-amsterdam",
  name: "Bert Haanstrakade 1051",
  description: "De gevel aan de waterzijde is circa 7,92 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_08-33-01_00212/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
