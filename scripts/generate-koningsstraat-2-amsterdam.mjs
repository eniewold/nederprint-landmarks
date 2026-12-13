// Koningsstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182298",
  origin: [121902.62,487309.72],
  groundHeight: 44.632,
  groundSamplePoints: [[3.003,3.296],[3.848,2.52],[2.157,4.072],[3.713,4.069]],
  groundNapM: 1.642,
  parts: [
  {
    vertices: [
      [3.779,0.749,-0.55],
      [-0.372,-3.823,-0.55],
      [-3.769,-0.737,-0.55],
      [0.399,3.853,-0.55],
      [0.418,3.788,-0.55],
      [2.97,-0.143,-0.55],
      [0.272,3.714,-0.55],
      [0.418,3.788,9.68],
      [0.399,3.853,9.654],
      [3.779,0.749,9.563],
      [2.97,-0.143,11.489],
      [2.97,-0.143,10.529],
      [2.054,0.489,10.674],
      [2.054,0.489,11.573],
      [-0.372,-3.823,11.885],
      [-3.769,-0.737,12.188],
      [0.272,3.714,9.804],
      [0.272,3.714,11.71],
    ],
    faces: [
      [2,5,1],
      [5,2,6],
      [6,3,4],
      [5,4,0],
      [5,6,4],
      [3,8,4],
      [7,4,8],
      [4,7,9],
      [9,0,4],
      [12,13,10],
      [10,11,12],
      [11,10,14],
      [1,5,11],
      [11,14,1],
      [14,2,1],
      [2,14,15],
      [8,3,6],
      [6,16,8],
      [16,17,12],
      [13,12,17],
      [0,9,5],
      [11,5,9],
      [16,6,2],
      [16,15,17],
      [15,16,2],
      [16,12,7],
      [7,8,16],
      [11,9,12],
      [7,12,9],
      [14,10,13],
      [17,15,13],
      [14,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.78,0.749],[0.399,3.854]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.48,3.06,0.72],[4.02,6.03,0.65],[7.04,9.05,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.97,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "koningsstraat-2-amsterdam",
  name: "Koningsstraat 2 (Amsterdam)",
  description: "Koningsstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01095/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004036?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
