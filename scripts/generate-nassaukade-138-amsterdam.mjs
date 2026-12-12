// Nassaukade 138 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156131",
  origin: [120046.59,487324.53],
  groundHeight: 43.86,
  groundSamplePoints: [[7.402,-2.714],[6.609,-3.999],[8.196,-1.428],[8.296,-3.265]],
  groundNapM: 0.87,
  parts: [
  {
    vertices: [
      [-4.601,4.789,-0.55],
      [7.84,0.563,-0.55],
      [4.668,-4.579,-0.55],
      [-7.6,-0.961,-0.55],
      [3.671,-4.285,-0.55],
      [6.797,0.917,-0.55],
      [6.797,0.917,17.063],
      [-4.601,4.789,17.498],
      [7.84,0.563,14.245],
      [-7.6,-0.961,17.544],
      [3.671,-4.285,17.119],
      [4.668,-4.579,14.488],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,6],
      [6,5,0],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [10,3,4],
      [3,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.667,-4.575],[7.84,0.566]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.96,0.72],[4.15,6.11,0.65],[7.12,9.07,0.65],[10.08,12.04,0.65],[13.05,15.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.64,
    sill: false,
    ledge: 3.48,
    top: {"center":3.02,"width":4.96,"peak":18.58,"eave":15.49,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-138-amsterdam",
  name: "Nassaukade 138",
  description: "De gevel aan de waterzijde is circa 6,04 m breed met halsgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01103/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
