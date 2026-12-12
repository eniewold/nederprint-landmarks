// Hobbemakade 69 · pand 163635 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163635",
  origin: [120867.3,485199.29],
  groundHeight: 44.185,
  groundSamplePoints: [[6.808,1.538],[6.774,0.113],[6.841,2.964],[7.857,1.514]],
  groundNapM: 1.195,
  parts: [
  {
    vertices: [
      [5.39,-1.296,-0.55],
      [-5.22,-4.351,-0.55],
      [-5.886,-2.119,-0.55],
      [-4.933,-1.852,-0.55],
      [-5.849,1.053,-0.55],
      [-5.026,1.322,-0.55],
      [5.524,4.407,-0.55],
      [4.544,-1.539,-0.55],
      [4.653,4.152,-0.55],
      [-5.026,1.322,14.851],
      [-5.849,1.053,14.836],
      [-4.933,-1.852,14.863],
      [-5.22,-4.351,14.865],
      [4.544,-1.539,15.055],
      [-5.886,-2.119,14.845],
      [5.524,4.407,12.294],
      [4.653,4.152,15.039],
      [5.39,-1.296,12.39],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [8,6,0],
      [1,3,7],
      [7,8,0],
      [5,7,3],
      [8,7,5],
      [4,10,5],
      [9,5,10],
      [10,4,3],
      [3,11,10],
      [12,1,7],
      [7,13,12],
      [2,14,3],
      [11,3,14],
      [14,2,1],
      [1,12,14],
      [8,16,15],
      [15,6,8],
      [6,15,0],
      [17,0,15],
      [5,9,8],
      [16,8,9],
      [17,7,0],
      [7,17,13],
      [14,12,11],
      [9,10,11],
      [13,16,9],
      [13,11,12],
      [13,9,11],
      [15,16,17],
      [13,17,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.391,-1.281],[5.525,4.421]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.58,0.72],[4.77,7.04,0.65],[7.87,10.13,0.65],[11.32,13.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.95,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-69-12163635-amsterdam",
  name: "Hobbemakade 69 · pand 163635",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_09-14-27_00603/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
