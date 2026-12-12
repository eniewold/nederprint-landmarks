// Korte Marnixkade 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173748",
  origin: [120635.15,488608.67],
  groundHeight: 44.469,
  groundSamplePoints: [[-3.472,-6.724],[-4.417,-5.767],[-2.527,-7.682],[-4.219,-7.462]],
  groundNapM: 1.479,
  parts: [
  {
    vertices: [
      [-0.172,-6.643,-0.55],
      [-2.472,-5.811,-0.55],
      [-4.401,-3.857,-0.55],
      [-0.058,6.733,-0.55],
      [4.774,4.775,-0.55],
      [3.539,1.886,-0.55],
      [2.424,-0.603,-0.55],
      [-1.971,-5.993,-0.55],
      [-3.919,-2.684,-0.55],
      [4.774,4.775,17.222],
      [-0.058,6.733,17.327],
      [3.539,1.886,17.406],
      [2.424,-0.603,17.566],
      [-3.919,-2.684,17.918],
      [-2.472,-5.811,16.936],
      [-1.971,-5.993,17.992],
      [-0.172,-6.643,17.95],
      [-4.401,-3.857,14.814],
    ],
    faces: [
      [8,7,1],
      [1,2,8],
      [5,3,4],
      [7,8,6],
      [7,6,0],
      [6,3,5],
      [3,6,8],
      [3,10,9],
      [9,4,3],
      [4,9,5],
      [11,5,9],
      [5,11,6],
      [12,6,11],
      [10,3,8],
      [8,13,10],
      [14,1,7],
      [7,15,14],
      [6,12,0],
      [16,0,12],
      [17,8,2],
      [8,17,13],
      [17,2,1],
      [1,14,17],
      [16,7,0],
      [7,16,15],
      [13,14,15],
      [14,13,17],
      [11,10,12],
      [11,9,10],
      [15,16,12],
      [13,12,10],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.401,-3.861],[-0.621,-7.691]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.61,0.65],[7.62,9.82,0.65],[10.83,13.04,0.65],[14.05,16.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.89,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixkade-8-amsterdam",
  name: "Korte Marnixkade 8",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02033/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
