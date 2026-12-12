// Scheepsbouwweg 151 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249172",
  origin: [121816.19,491130.78],
  groundHeight: 44.218,
  groundSamplePoints: [[6.362,-1.765],[6.062,-2.85],[6.663,-0.679],[5.351,-1.485]],
  groundNapM: 1.228,
  parts: [
  {
    vertices: [
      [-3.877,1.48,-0.55],
      [-3.911,1.669,-0.55],
      [-3.454,3.31,-0.55],
      [4.652,1.063,-0.55],
      [3.449,-3.279,-0.55],
      [-4.66,-1.022,-0.55],
      [-4.062,1.128,-0.55],
      [3.449,-3.279,7.009],
      [4.652,1.063,7.011],
      [-3.454,3.31,6.879],
      [-3.911,1.669,6.878],
      [-4.062,1.128,6.878],
      [-4.66,-1.022,6.877],
      [-3.877,1.48,6.879],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,6],
      [3,0,2],
      [4,6,0],
      [3,8,7],
      [7,4,3],
      [10,2,1],
      [2,10,9],
      [12,6,5],
      [6,12,11],
      [2,9,3],
      [8,3,9],
      [12,5,4],
      [4,7,12],
      [11,0,6],
      [0,11,13],
      [10,1,0],
      [0,13,10],
      [8,9,13],
      [12,7,11],
      [13,11,7],
      [10,13,9],
      [8,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.448,-3.295],[4.651,1.047]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.97,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-151-amsterdam",
  name: "Scheepsbouwweg 151",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01413/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
