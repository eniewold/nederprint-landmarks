// Langestraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175369",
  origin: [121318.37,488004.42],
  groundHeight: 43.368,
  groundSamplePoints: [[3.876,-1.617],[3.354,-2.565],[4.399,-0.669],[4.796,-2.123]],
  groundNapM: 0.378,
  parts: [
  {
    vertices: [
      [-1.643,2.862,-0.55],
      [3.74,0.925,-0.55],
      [1.65,-2.867,-0.55],
      [-3.728,-0.93,-0.55],
      [-3.536,-0.58,-0.55],
      [0.651,2.037,-0.55],
      [0.651,2.037,11.016],
      [0.651,2.037,8.95],
      [-1.643,2.862,11.227],
      [3.74,0.925,8.891],
      [-3.536,-0.58,10.939],
      [-3.536,-0.58,8.918],
      [1.65,-2.867,8.807],
      [-3.728,-0.93,8.91],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [2,3,4],
      [4,5,2],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [10,11,7],
      [7,6,10],
      [1,9,12],
      [12,2,1],
      [13,4,3],
      [4,13,11],
      [12,3,2],
      [3,12,13],
      [11,0,4],
      [11,10,8],
      [0,11,8],
      [7,11,12],
      [12,9,7],
      [13,12,11],
      [10,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.649,-2.861],[3.739,0.931]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.33,2.89,0.72],[3.9,5.44,0.58],[6.4,7.94,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.8,
    sill: true,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "langestraat-4-amsterdam",
  name: "Langestraat 4 (Amsterdam)",
  description: "Langestraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01023/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004126?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
