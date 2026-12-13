// Marnixstraat 362 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174452",
  origin: [120427.53,486580.34],
  groundHeight: 44.469,
  groundSamplePoints: [[8.108,2.808],[8.391,1.219],[7.826,4.397],[9.142,2.992]],
  groundNapM: 1.479,
  parts: [
  {
    vertices: [
      [-7.809,-0.03,-0.55],
      [6.215,5.746,-0.55],
      [7.344,-0.61,-0.55],
      [-6.35,-5.426,-0.55],
      [-0.772,-3.464,-0.55],
      [-1.98,2.371,-0.55],
      [-1.98,2.371,16.455],
      [-7.809,-0.03,15.451],
      [6.215,5.746,16.356],
      [-1.98,2.371,16.819],
      [-0.772,-3.464,16.5],
      [-0.772,-3.464,16.799],
      [7.344,-0.61,16.344],
      [-6.35,-5.426,15.547],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [6,9,8],
      [1,5,8],
      [6,8,5],
      [9,6,10],
      [10,11,9],
      [1,8,12],
      [12,2,1],
      [7,0,3],
      [3,13,7],
      [12,4,2],
      [10,12,11],
      [4,12,10],
      [13,3,4],
      [4,10,13],
      [8,9,12],
      [11,12,9],
      [6,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.344,-0.606],[6.214,5.749]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,4.19,0.663],[5.27,8.05,0.58],[8.95,11.73,0.58],[12.63,15.41,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.33,
    sill: true,
    ledge: 4.99,
  },
  {
    line: [[-7.81,-0.026],[-6.35,-5.423]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.37,0.601],[4.45,6.38,0.58],[7.28,9.21,0.58],[10.11,12.04,0.58],[12.94,14.88,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-362-amsterdam",
  name: "Marnixstraat 362 (Amsterdam)",
  description: "Marnixstraat 362 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00369/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
