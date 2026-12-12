// Stadhouderskade 520 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012193147",
  origin: [120890.34,485964.99],
  groundHeight: 45.048,
  groundSamplePoints: [[-2.734,-3.158],[-1.123,-4.551]],
  groundNapM: 2.058,
  parts: [
  {
    vertices: [
      [-4.979,0.753,-0.55],
      [-1.375,4.921,-0.55],
      [5.067,-0.651,-0.55],
      [1.37,-4.927,-0.55],
      [-4.964,0.547,-0.55],
      [-4.866,0.655,-0.55],
      [5.067,-0.651,3.221],
      [-1.375,4.921,3.203],
      [-4.866,0.655,4.118],
      [-4.964,0.547,4.142],
      [-4.979,0.753,4.118],
      [1.37,-4.927,4.159],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [1,7,2],
      [6,2,7],
      [8,5,4],
      [4,9,8],
      [10,0,5],
      [5,8,10],
      [2,6,3],
      [11,3,6],
      [9,4,3],
      [3,11,9],
      [7,1,0],
      [0,10,7],
      [11,6,8],
      [8,9,11],
      [7,10,8],
      [7,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.374,4.925],[-5.074,0.648]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.7,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.34,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.068,-0.647],[-1.374,4.925]],
    margin: 0.68,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.61,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-520-amsterdam",
  name: "Stadhouderskade 520",
  description: "De gevel aan de waterzijde is circa 5,66 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01535/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
