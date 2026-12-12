// Staalstraat 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171158",
  origin: [121648.92,486830.12],
  groundHeight: 44.141,
  groundSamplePoints: [[4.01,-1.472],[2.617,-3.929],[5.404,0.985],[4.924,-1.99]],
  groundNapM: 1.151,
  parts: [
  {
    vertices: [
      [0.051,-5.733,-0.55],
      [-6.222,-5.159,-0.55],
      [0.995,6.788,-0.55],
      [5.65,4.169,-0.55],
      [5.624,4.095,-0.55],
      [-2.152,-5.531,-0.55],
      [3.533,5.36,-0.55],
      [3.533,5.36,13.901],
      [0.995,6.788,9.824],
      [5.65,4.169,10.003],
      [5.624,4.095,9.983],
      [0.051,-5.733,10.486],
      [-2.152,-5.531,13.761],
      [-6.222,-5.159,8.447],
    ],
    faces: [
      [5,1,2],
      [6,3,4],
      [6,0,5],
      [5,2,6],
      [0,6,4],
      [2,8,6],
      [7,6,8],
      [6,7,9],
      [9,3,6],
      [3,9,10],
      [10,4,3],
      [4,10,0],
      [11,0,10],
      [11,5,0],
      [5,11,12],
      [13,2,1],
      [2,13,8],
      [13,1,5],
      [5,12,13],
      [9,7,10],
      [11,10,12],
      [12,10,7],
      [13,12,7],
      [7,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.049,-5.72],[5.623,4.108]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.42,0.72],[4.61,6.92,0.65],[7.93,10.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.89,
    sill: false,
    ledge: 3.94,
  },
  {
    line: [[-6.224,-5.146],[0.049,-5.72]],
    margin: 0.5,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.02,0.65],[4.21,6.13,0.65],[7.14,9.05,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "staalstraat-9-amsterdam",
  name: "Staalstraat 9",
  description: "De gevel aan de waterzijde is circa 11,3 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03580/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
