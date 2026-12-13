// Foeliedwarsstraat 60 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181579",
  origin: [122558.64,487069.99],
  groundHeight: 44.813,
  groundSamplePoints: [[4.945,5.632],[5.665,5.003],[4.226,6.26],[5.636,6.423]],
  groundNapM: 1.823,
  parts: [
  {
    vertices: [
      [2.618,5.858,-0.55],
      [5.497,3.345,-0.55],
      [-2.626,-5.882,-0.55],
      [-5.5,-3.368,-0.55],
      [1.076,4.104,-0.55],
      [3.969,1.609,-0.55],
      [-1.198,-4.26,-0.55],
      [-4.178,-1.865,-0.55],
      [2.618,5.858,9.632],
      [1.076,4.104,15.61],
      [-4.178,-1.865,12.521],
      [-4.178,-1.865,15.577],
      [5.497,3.345,9.645],
      [3.969,1.609,15.565],
      [-5.5,-3.368,12.519],
      [-2.626,-5.882,12.555],
      [-1.198,-4.26,12.558],
      [-1.198,-4.26,15.533],
    ],
    faces: [
      [5,0,1],
      [4,5,6],
      [7,2,3],
      [6,7,4],
      [0,5,4],
      [2,7,6],
      [8,0,4],
      [4,9,8],
      [10,4,7],
      [10,11,9],
      [4,10,9],
      [0,8,1],
      [12,1,8],
      [1,12,5],
      [13,5,12],
      [14,7,3],
      [7,14,10],
      [14,3,2],
      [2,15,14],
      [17,10,16],
      [10,17,11],
      [6,16,15],
      [15,2,6],
      [5,13,16],
      [16,6,5],
      [17,16,13],
      [8,9,13],
      [13,12,8],
      [10,14,15],
      [15,16,10],
      [9,11,17],
      [17,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.497,3.358],[2.618,5.871]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.71,2.73,0.72],[4.02,5.53,0.65],[6.54,8.05,0.65],[9.06,10.57,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.93,
    sill: false,
    ledge: 3.07,
  },
  {
    line: [[-5.501,-3.354],[-2.627,-5.869]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.94,0.72],[4.13,6.03,0.65],[7.04,8.94,0.65],[9.95,11.85,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "foeliedwarsstraat-60-amsterdam",
  name: "Foeliedwarsstraat 60 (Amsterdam)",
  description: "Foeliedwarsstraat 60 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01619/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002889?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
