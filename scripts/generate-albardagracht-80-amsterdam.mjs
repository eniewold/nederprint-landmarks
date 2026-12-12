// Albardagracht 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240142",
  origin: [115294.3,488243.05],
  groundHeight: 42.755,
  groundSamplePoints: [[0.111,-5.999],[1.553,-5.965],[-1.331,-6.033],[0.136,-7.049]],
  groundNapM: -0.235,
  parts: [
  {
    vertices: [
      [-2.931,4.611,-0.55],
      [2.793,4.727,-0.55],
      [2.968,-4.578,-0.55],
      [-2.801,-4.713,-0.55],
      [2.905,-1.244,-0.55],
      [-2.849,-1.308,-0.55],
      [2.793,4.727,9.004],
      [-2.931,4.611,9.076],
      [-2.849,-1.308,5.995],
      [-2.849,-1.308,9.057],
      [2.905,-1.244,6.159],
      [2.905,-1.244,8.983],
      [-2.801,-4.713,6.034],
      [2.968,-4.578,6.198],
    ],
    faces: [
      [5,1,4],
      [5,2,3],
      [1,5,0],
      [2,5,4],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [9,8,10],
      [10,11,9],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [8,5,3],
      [3,12,8],
      [12,3,2],
      [2,13,12],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,13],
      [13,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.805,-4.717],[2.964,-4.582]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.02,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-80-amsterdam",
  name: "Albardagracht 80",
  description: "De gevel aan de waterzijde is circa 5,77 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02170/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
