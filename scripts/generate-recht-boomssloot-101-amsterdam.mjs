// Recht Boomssloot 101 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182086",
  origin: [122125.77,487212.49],
  groundHeight: 44.749,
  groundSamplePoints: [[-3.229,-2.833],[-4.255,-1.895],[-2.203,-3.77],[-3.937,-3.608]],
  groundNapM: 1.759,
  parts: [
  {
    vertices: [
      [0.102,3.612,-0.55],
      [4.439,0.085,-0.55],
      [-0.266,-3.725,-0.55],
      [-0.301,-3.676,-0.55],
      [-4.37,0.025,-0.55],
      [4.439,0.085,9.805],
      [0.102,3.612,9.828],
      [-4.37,0.025,9.887],
      [-0.301,-3.676,9.867],
      [-0.266,-3.725,9.867],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [4,7,6],
      [6,0,4],
      [8,4,3],
      [4,8,7],
      [8,3,2],
      [2,9,8],
      [5,2,1],
      [2,5,9],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.37,0.039],[-0.266,-3.711]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.22,0.65],[7.23,9.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.83,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-101-amsterdam",
  name: "Recht Boomssloot 101",
  description: "De gevel aan de waterzijde is circa 5,56 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00541/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
