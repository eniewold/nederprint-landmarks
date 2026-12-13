// Korte Keizersstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182689",
  origin: [122012.23,487159.12],
  groundHeight: 44.989,
  groundSamplePoints: [[-2.701,2.908],[-1.252,4.053],[-4.149,1.763],[-3.352,3.732]],
  groundNapM: 1.999,
  parts: [
  {
    vertices: [
      [1.034,4.138,-0.55],
      [4.626,0.687,-0.55],
      [-0.671,-4.221,-0.55],
      [-4.762,-0.441,-0.55],
      [4.626,0.687,11.724],
      [1.034,4.138,11.722],
      [-0.671,-4.221,11.65],
      [-4.762,-0.441,11.647],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.761,-0.441],[-0.671,-4.22]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,2.44,0.599],[4.1,5.78,0.599],[6.72,8.4,0.599],[9.57,11.25,0.599]],
    depth: 0.41,
    arch: 0,
    crown: 11.61,
    sill: false,
    ledge: 3.24,
  },
  {
    line: [[1.034,4.139],[-4.761,-0.441]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.72,0.567],[3.91,5.59,0.567],[6.6,8.29,0.567],[9.3,10.98,0.567]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-keizersstraat-5-amsterdam",
  name: "Korte Keizersstraat 5 (Amsterdam)",
  description: "Korte Keizersstraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00947/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004074?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
