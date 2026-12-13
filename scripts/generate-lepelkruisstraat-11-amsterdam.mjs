// Lepelkruisstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180453",
  origin: [122411.13,486234.09],
  groundHeight: 43.902,
  groundSamplePoints: [[-5.469,-1.658],[-5.067,-2.992],[-5.871,-0.324],[-6.475,-1.961]],
  groundNapM: 0.912,
  parts: [
  {
    vertices: [
      [-4.983,1.402,-0.55],
      [3.355,3.943,-0.55],
      [4.973,-1.414,-0.55],
      [-3.376,-3.933,-0.55],
      [3.355,3.943,11.722],
      [-4.983,1.402,11.877],
      [4.973,-1.414,11.748],
      [-3.376,-3.933,11.903],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.98,1.399],[-3.373,-3.936]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.66,2.9,0.599],[3.91,5.65,0.599],[6.99,8.73,0.599],[9.41,11.15,0.599]],
    depth: 0.41,
    arch: 0,
    crown: 11.84,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "lepelkruisstraat-11-amsterdam",
  name: "Lepelkruisstraat 11 (Amsterdam)",
  description: "Lepelkruisstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02413/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004165?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
