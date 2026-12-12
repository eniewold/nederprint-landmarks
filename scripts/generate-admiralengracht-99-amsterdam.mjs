// Admiralengracht 99 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012083344",
  origin: [118885.65,486821.09],
  groundHeight: 43.485,
  groundSamplePoints: [[6.797,1.185],[7.1,-0.544],[6.495,2.914],[7.832,1.366]],
  groundNapM: 0.495,
  parts: [
  {
    vertices: [
      [6.072,-2.515,-0.55],
      [-4.863,-4.426,-0.55],
      [-6.072,2.49,-0.55],
      [4.863,4.401,-0.55],
      [-2.487,3.117,-0.55],
      [1.278,3.774,-0.55],
      [2.399,3.97,-0.55],
      [3.576,-2.951,-0.55],
      [2.553,-3.13,-0.55],
      [2.178,-3.196,-0.55],
      [2.399,3.97,16.967],
      [1.278,3.774,15.097],
      [4.863,4.401,12.754],
      [-6.072,2.49,12.438],
      [-4.863,-4.426,12.403],
      [-2.487,3.117,12.466],
      [6.072,-2.515,12.718],
      [-2.487,3.117,15.003],
      [2.178,-3.196,12.457],
      [2.178,-3.196,15.269],
      [2.553,-3.13,15.278],
      [3.576,-2.951,16.985],
    ],
    faces: [
      [1,2,4],
      [6,3,0],
      [4,9,1],
      [6,8,5],
      [7,6,0],
      [5,9,4],
      [8,6,7],
      [9,5,8],
      [5,11,6],
      [10,6,11],
      [6,10,12],
      [12,3,6],
      [14,2,1],
      [2,14,13],
      [2,13,4],
      [15,4,13],
      [3,12,16],
      [16,0,3],
      [15,17,11],
      [5,4,15],
      [15,11,5],
      [17,15,18],
      [18,19,17],
      [14,1,9],
      [9,18,14],
      [18,9,8],
      [18,20,19],
      [20,18,8],
      [16,7,0],
      [7,16,21],
      [20,8,7],
      [7,21,20],
      [15,13,14],
      [14,18,15],
      [17,19,11],
      [20,11,19],
      [12,10,16],
      [21,16,10],
      [11,21,10],
      [21,11,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.072,-2.505],[4.863,4.411]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.57,0.65],[7.58,9.75,0.65],[10.76,12.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.57,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-99-amsterdam",
  name: "Admiralengracht 99",
  description: "De gevel aan de waterzijde is circa 7,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00680/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
