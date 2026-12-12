// Veemarkt 76 · pand 084584 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012084584",
  origin: [124322.49,486723.22],
  groundHeight: 43.834,
  groundSamplePoints: [[0.044,-7.344],[1.994,-7.335],[-1.907,-7.354],[0.049,-8.394]],
  groundNapM: 0.844,
  parts: [
  {
    vertices: [
      [-3.864,-6.004,-0.55],
      [-3.925,5.983,-0.55],
      [3.847,6.02,-0.55],
      [3.938,-5.965,-0.55],
      [0.153,6.002,-0.55],
      [-3.898,0.579,-0.55],
      [-3.864,-6.004,4.926],
      [3.938,-5.965,4.894],
      [0.153,6.002,5.991],
      [0.153,6.002,4.771],
      [-3.925,5.983,7.063],
      [-0.96,0.439,6.301],
      [-0.96,0.439,4.84],
      [-3.898,0.579,4.85],
      [-3.898,0.579,7.073],
      [3.847,6.02,4.756],
    ],
    faces: [
      [5,2,3],
      [3,0,5],
      [5,1,4],
      [2,5,4],
      [7,0,3],
      [0,7,6],
      [1,10,9],
      [9,4,1],
      [8,9,10],
      [9,8,12],
      [11,12,8],
      [13,1,5],
      [13,14,10],
      [1,13,10],
      [11,13,12],
      [13,11,14],
      [2,15,3],
      [7,3,15],
      [4,9,15],
      [15,2,4],
      [13,5,0],
      [0,6,13],
      [8,10,11],
      [14,11,10],
      [15,9,12],
      [6,7,12],
      [12,13,6],
      [15,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.864,-6.014],[3.938,-5.975]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.22,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.86,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-76-12084584-amsterdam",
  name: "Veemarkt 76 · pand 084584",
  description: "De gevel aan de waterzijde is circa 7,8 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000218/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
