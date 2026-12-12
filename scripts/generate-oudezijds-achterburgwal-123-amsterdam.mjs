// Oudezijds Achterburgwal 123 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171791",
  origin: [121674.55,487252.48],
  groundHeight: 43.667,
  groundSamplePoints: [[-6.122,3.489],[-5.584,4.301],[-6.659,2.676],[-6.998,4.068]],
  groundNapM: 0.677,
  parts: [
  {
    vertices: [
      [-6.07,1.119,-0.55],
      [-3.921,4.369,-0.55],
      [6.489,-1.467,-0.55],
      [5.608,-3.135,-0.55],
      [4.3,-2.402,-0.55],
      [3.367,-4.172,-0.55],
      [4.131,-2.721,-0.55],
      [4.351,-0.268,-0.55],
      [4.351,-0.268,15.029],
      [4.351,-0.268,12.567],
      [-3.921,4.369,15.079],
      [3.29,-2.518,15.001],
      [3.29,-2.518,12.6],
      [4.3,-2.402,12.523],
      [5.608,-3.135,12.403],
      [6.489,-1.467,12.37],
      [-6.07,1.119,15.037],
      [3.367,-4.172,14.981],
      [4.131,-2.721,14.999],
      [4.131,-2.721,12.529],
    ],
    faces: [
      [7,5,0],
      [0,1,7],
      [4,2,3],
      [5,7,6],
      [2,4,7],
      [6,7,4],
      [1,10,9],
      [9,7,1],
      [8,9,10],
      [9,8,12],
      [11,12,8],
      [14,4,3],
      [4,14,13],
      [2,15,3],
      [14,3,15],
      [17,0,5],
      [0,17,16],
      [16,1,0],
      [1,16,10],
      [12,11,18],
      [18,19,12],
      [4,13,6],
      [19,6,13],
      [7,9,15],
      [15,2,7],
      [19,18,17],
      [5,6,19],
      [19,17,5],
      [13,14,15],
      [12,19,13],
      [15,9,13],
      [12,13,9],
      [10,16,11],
      [11,8,10],
      [17,18,11],
      [17,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.921,4.369],[-6.071,1.119]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.52,0.72],[4.6,6.43,0.58],[7.33,9.17,0.58],[10.07,11.91,0.58],[12.81,14.64,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.0,
    sill: true,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-123-amsterdam",
  name: "Oudezijds Achterburgwal 123",
  description: "De gevel aan de waterzijde is circa 3,9 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01485/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
