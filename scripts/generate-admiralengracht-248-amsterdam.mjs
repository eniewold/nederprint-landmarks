// Admiralengracht 248 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012121877",
  origin: [118838.72,487486.36],
  groundHeight: 44.224,
  groundSamplePoints: [[-6.831,-1.239],[-6.553,-2.779],[-7.109,0.301],[-7.864,-1.426]],
  groundNapM: 1.234,
  parts: [
  {
    vertices: [
      [-6.058,2.073,-0.55],
      [4.944,4.062,-0.55],
      [6.056,-2.099,-0.55],
      [-4.946,-4.087,-0.55],
      [1.996,3.529,-0.55],
      [3.301,-2.596,-0.55],
      [-1.159,-3.402,-0.55],
      [-2.254,2.761,-0.55],
      [-2.254,2.761,18.891],
      [-6.058,2.073,14.507],
      [6.056,-2.099,12.529],
      [4.944,4.062,12.504],
      [-4.946,-4.087,14.515],
      [3.301,-2.596,13.604],
      [3.301,-2.596,12.551],
      [1.996,3.529,12.528],
      [1.996,3.529,13.864],
      [-1.159,-3.402,18.88],
    ],
    faces: [
      [6,3,0],
      [1,5,4],
      [5,1,2],
      [7,6,0],
      [6,4,5],
      [4,6,7],
      [0,9,7],
      [8,7,9],
      [1,11,2],
      [10,2,11],
      [9,0,3],
      [3,12,9],
      [15,16,13],
      [13,14,15],
      [14,6,5],
      [14,13,17],
      [6,14,17],
      [12,3,6],
      [6,17,12],
      [7,8,15],
      [15,4,7],
      [16,15,8],
      [4,15,11],
      [11,1,4],
      [10,5,2],
      [5,10,14],
      [9,17,8],
      [17,9,12],
      [17,13,8],
      [16,8,13],
      [11,15,14],
      [14,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.059,2.081],[-4.946,-4.079]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.55,2.87,0.72],[3.76,5.6,0.65],[6.61,8.45,0.65],[9.52,11.36,0.65],[12.31,14.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.07,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-248-amsterdam",
  name: "Admiralengracht 248",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00168/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
