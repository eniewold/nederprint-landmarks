// Hobbemakade 78 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162129",
  origin: [120851.05,485129.56],
  groundHeight: 43.827,
  groundSamplePoints: [[7.485,1.316],[7.787,2.726],[7.182,-0.094],[8.512,1.096]],
  groundNapM: 0.837,
  parts: [
  {
    vertices: [
      [6.769,4.405,-0.55],
      [5.56,-1.233,-0.55],
      [-5.593,-4.182,-0.55],
      [-6.858,0.762,-0.55],
      [-4.53,1.213,-0.55],
      [-4.53,1.213,15.292],
      [-6.858,0.762,15.129],
      [6.769,4.405,16.083],
      [-5.593,-4.182,15.225],
      [5.56,-1.233,16.007],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [3,6,4],
      [5,4,6],
      [4,5,0],
      [7,0,5],
      [8,2,1],
      [1,9,8],
      [6,3,2],
      [2,8,6],
      [0,7,9],
      [9,1,0],
      [6,8,5],
      [9,7,5],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.56,-1.22],[6.77,4.419]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.09,0.72],[4.72,7.49,0.65],[8.5,11.27,0.65],[12.28,15.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.96,
    sill: false,
    ledge: 4.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-78-amsterdam",
  name: "Hobbemakade 78",
  description: "De gevel aan de waterzijde is circa 5,77 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-59-09_00543/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
