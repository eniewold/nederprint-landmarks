// Monnikenstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177912",
  origin: [121793.96,487357.45],
  groundHeight: 44.221,
  groundSamplePoints: [[-1.545,-5.352],[-0.385,-5.739],[-2.705,-4.965],[-1.877,-6.348]],
  groundNapM: 1.231,
  parts: [
  {
    vertices: [
      [-1.165,4.921,-0.55],
      [3.433,3.187,-0.55],
      [1.734,-2.859,-0.55],
      [1.204,-4.847,-0.55],
      [-3.436,-3.297,-0.55],
      [-1.496,-3.945,-0.55],
      [1.596,3.88,-0.55],
      [1.596,3.88,4.294],
      [-1.165,4.921,3.53],
      [3.433,3.187,3.75],
      [-3.436,-3.297,3.888],
      [1.204,-4.847,3.626],
      [1.734,-2.859,3.662],
      [-1.496,-3.945,4.416],
    ],
    faces: [
      [2,3,5],
      [6,4,0],
      [2,6,1],
      [4,2,5],
      [2,4,6],
      [0,8,6],
      [7,6,8],
      [6,7,9],
      [9,1,6],
      [8,0,4],
      [4,10,8],
      [2,12,11],
      [11,3,2],
      [11,5,3],
      [5,11,13],
      [1,9,12],
      [12,2,1],
      [10,4,5],
      [5,13,10],
      [8,10,7],
      [13,7,10],
      [12,9,7],
      [13,11,12],
      [12,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.432,3.188],[-1.166,4.922]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.12,0.534]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.76,
    sill: true,
    ledge: null,
  },
  {
    line: [[-3.437,-3.297],[1.203,-4.846]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.22,0.531]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "monnikenstraat-8-amsterdam",
  name: "Monnikenstraat 8 (Amsterdam)",
  description: "Monnikenstraat 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02889/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003809?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
