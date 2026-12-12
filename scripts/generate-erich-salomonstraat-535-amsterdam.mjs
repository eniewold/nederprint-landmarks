// Erich Salomonstraat 535 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012129996",
  origin: [128570.39,485484.84],
  groundHeight: 43.157,
  groundSamplePoints: [[-1.204,4.787],[-3.154,2.567]],
  groundNapM: 0.167,
  parts: [
  {
    vertices: [
      [-6.036,-2.766,-0.55],
      [1.76,6.113,-0.55],
      [3.231,4.821,-0.55],
      [3.67,5.321,-0.55],
      [5.441,3.77,-0.55],
      [4.999,3.268,-0.55],
      [5.814,2.552,-0.55],
      [-1.983,-6.329,-0.55],
      [0.782,-3.18,-0.55],
      [-3.198,0.466,-0.55],
      [5.441,3.77,9.955],
      [3.67,5.321,9.967],
      [4.999,3.268,9.941],
      [-3.198,0.466,9.805],
      [-3.198,0.466,6.984],
      [0.782,-3.18,6.968],
      [0.782,-3.18,9.774],
      [-6.036,-2.766,6.911],
      [3.231,4.821,9.953],
      [1.76,6.113,9.964],
      [-1.983,-6.329,6.897],
      [5.814,2.552,9.935],
    ],
    faces: [
      [0,8,7],
      [8,0,9],
      [9,1,2],
      [5,3,4],
      [8,5,6],
      [8,2,5],
      [3,5,2],
      [2,8,9],
      [3,11,10],
      [10,4,3],
      [4,10,12],
      [12,5,4],
      [16,14,15],
      [14,16,13],
      [17,9,0],
      [9,17,14],
      [18,3,2],
      [3,18,11],
      [1,19,18],
      [18,2,1],
      [14,1,9],
      [14,13,19],
      [1,14,19],
      [20,0,7],
      [0,20,17],
      [8,15,20],
      [20,7,8],
      [5,12,21],
      [21,6,5],
      [6,21,15],
      [15,8,6],
      [16,15,21],
      [14,17,15],
      [20,15,17],
      [19,13,18],
      [10,11,12],
      [16,21,12],
      [16,18,13],
      [18,12,11],
      [18,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.814,2.555],[1.759,6.116]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.09,0.72],[4.28,6.26,0.65],[7.27,9.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.9,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "erich-salomonstraat-535-amsterdam",
  name: "Erich Salomonstraat 535",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000588/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
