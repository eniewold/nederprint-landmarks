// Veemarkt 92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062384",
  origin: [124390.66,486723.62],
  groundHeight: 44.134,
  groundSamplePoints: [[0.03,-7.358],[-1.853,-7.367],[1.913,-7.35],[0.035,-8.409]],
  groundNapM: 1.144,
  parts: [
  {
    vertices: [
      [3.79,-5.981,-0.55],
      [-3.743,-6.016,-0.55],
      [-3.803,6.002,-0.55],
      [3.736,6.036,-0.55],
      [3.759,0.776,-0.55],
      [0.706,6.022,-0.55],
      [0.706,6.022,4.457],
      [-3.803,6.002,4.454],
      [3.736,6.036,6.587],
      [0.706,6.022,5.78],
      [-3.743,-6.016,4.56],
      [3.79,-5.981,4.565],
      [0.471,0.809,5.724],
      [0.471,0.809,4.503],
      [3.759,0.776,4.505],
      [3.759,0.776,6.6],
    ],
    faces: [
      [4,0,1],
      [4,2,5],
      [5,3,4],
      [2,4,1],
      [2,7,5],
      [6,5,7],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [7,2,1],
      [1,10,7],
      [10,1,0],
      [0,11,10],
      [12,13,14],
      [14,15,12],
      [4,14,0],
      [11,0,14],
      [3,8,14],
      [14,4,3],
      [15,14,8],
      [12,6,13],
      [6,12,9],
      [11,14,13],
      [7,10,13],
      [13,6,7],
      [11,13,10],
      [15,8,9],
      [9,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.742,-6.026],[3.79,-5.991]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.88,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.52,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-92-amsterdam",
  name: "Veemarkt 92",
  description: "De gevel aan de waterzijde is circa 7,53 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000225/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
