// Da Costakade 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162078",
  origin: [120010.72,487307.57],
  groundHeight: 43.792,
  groundSamplePoints: [[-7.078,2.87],[-7.633,1.477],[-6.524,4.263],[-8.054,3.259]],
  groundNapM: 0.802,
  parts: [
  {
    vertices: [
      [4.694,-5.147,-0.55],
      [-6.932,-0.419,-0.55],
      [-4.714,5.155,-0.55],
      [6.938,0.416,-0.55],
      [6.124,0.747,-0.55],
      [3.465,-4.648,-0.55],
      [3.465,-4.648,17.129],
      [4.694,-5.147,16.063],
      [-4.714,5.155,16.385],
      [-6.932,-0.419,16.663],
      [6.938,0.416,16.164],
      [6.124,0.747,16.871],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [7,5,0],
      [5,7,6],
      [8,2,1],
      [1,9,8],
      [9,1,5],
      [5,6,9],
      [3,10,7],
      [7,0,3],
      [4,11,10],
      [10,3,4],
      [2,8,4],
      [11,4,8],
      [6,7,11],
      [10,11,7],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.715,5.157],[-6.933,-0.415]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.12,0.72],[4.31,6.42,0.65],[7.43,9.54,0.65],[10.55,12.66,0.65],[13.67,15.78,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.42,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-21-amsterdam",
  name: "Da Costakade 21",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00022/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
