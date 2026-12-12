// Wethouder Van Wijckstraat 84 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012148471",
  origin: [128166.57,478626.68],
  groundHeight: 42.184,
  groundSamplePoints: [[-0.85,-6.493],[-1.749,-6.493],[0.049,-6.494],[-0.85,-7.543]],
  groundNapM: -0.806,
  parts: [
  {
    vertices: [
      [-2.645,4.849,-0.55],
      [2.757,4.848,-0.55],
      [2.756,-4.248,-0.55],
      [0.95,-4.246,-0.55],
      [0.95,-5.156,-0.55],
      [-2.648,-5.155,-0.55],
      [2.757,4.848,8.189],
      [-2.645,4.849,8.176],
      [-2.648,-5.155,8.243],
      [0.95,-5.156,8.251],
      [0.95,-4.246,8.245],
      [2.756,-4.248,8.25],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,4],
      [9,4,10],
      [10,3,2],
      [2,11,10],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.648,-5.143],[2.755,-4.236]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.69,2.69,0.72],[3.85,5.27,0.65],[6.42,7.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.2,
    sill: false,
    ledge: 3.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-84-amsterdam",
  name: "Wethouder Van Wijckstraat 84",
  description: "De gevel aan de waterzijde is circa 5,48 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00322/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
