// Monnikenstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177929",
  origin: [121814.69,487364.18],
  groundHeight: 44.415,
  groundSamplePoints: [[-2.469,-5.81],[-1.561,-6.295],[-3.377,-5.325],[-2.964,-6.736]],
  groundNapM: 1.425,
  parts: [
  {
    vertices: [
      [-0.017,-5.59,-0.55],
      [-3.647,-3.65,-0.55],
      [0.123,5.781,-0.55],
      [3.588,3.424,-0.55],
      [-3.647,-3.65,14.915],
      [-0.017,-5.59,15.006],
      [3.588,3.424,15.061],
      [0.123,5.781,14.972],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.648,-3.649],[-0.017,-5.59]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.77,4.35,0.72],[5.23,7.65,0.58],[8.73,11.15,0.58],[11.79,14.21,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.9,
    sill: true,
    ledge: 4.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "monnikenstraat-23-amsterdam",
  name: "Monnikenstraat 23 (Amsterdam)",
  description: "Monnikenstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02885/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003809?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
