// Bloemgracht 99 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169841",
  origin: [120412.26,487488.97],
  groundHeight: 44.112,
  groundSamplePoints: [[-2.272,6.005],[-3.424,5.558],[-1.121,6.452],[-2.652,6.983]],
  groundNapM: 1.122,
  parts: [
  {
    vertices: [
      [0.605,5.406,-0.55],
      [4.053,-4.017,-0.55],
      [-0.442,-5.616,-0.55],
      [-4.084,3.842,-0.55],
      [0.299,5.544,-0.55],
      [0.396,5.293,-0.55],
      [1.805,-4.816,-0.55],
      [-1.654,4.786,-0.55],
      [1.805,-4.816,15.467],
      [4.053,-4.017,11.225],
      [-0.442,-5.616,11.302],
      [-1.654,4.786,15.494],
      [-4.084,3.842,10.944],
      [0.396,5.293,11.757],
      [0.299,5.544,11.769],
      [0.605,5.406,11.339],
    ],
    faces: [
      [5,1,6],
      [7,2,3],
      [5,7,4],
      [1,5,0],
      [2,7,6],
      [7,5,6],
      [9,6,1],
      [6,9,8],
      [10,2,6],
      [6,8,10],
      [3,12,7],
      [11,7,12],
      [12,3,2],
      [2,10,12],
      [4,14,13],
      [13,5,4],
      [5,13,15],
      [15,0,5],
      [7,11,14],
      [14,4,7],
      [0,15,9],
      [9,1,0],
      [8,11,12],
      [12,10,8],
      [11,8,9],
      [13,14,11],
      [9,15,13],
      [13,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.519,5.64],[-4.087,3.852]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.56,0.72],[4.64,6.44,0.58],[7.34,9.15,0.58],[10.05,11.85,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.21,
    sill: true,
    ledge: 3.8,
    top: {"center":2.47,"width":3.86,"peak":16.61,"eave":12.06,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-99-amsterdam",
  name: "Bloemgracht 99",
  description: "De gevel aan de waterzijde is circa 4,94 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01120/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
