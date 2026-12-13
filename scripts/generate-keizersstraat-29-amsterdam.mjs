// Keizersstraat 29 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171309",
  origin: [121943.48,487220.22],
  groundHeight: 44.868,
  groundSamplePoints: [[5.92,-5.352],[5.086,-6.274],[6.754,-4.43],[6.699,-6.056]],
  groundNapM: 1.878,
  parts: [
  {
    vertices: [
      [6.587,-2.603,-0.55],
      [3.251,-6.291,-0.55],
      [-6.594,2.599,-0.55],
      [-3.259,6.293,-0.55],
      [4.458,-0.68,-0.55],
      [0.966,-4.228,-0.55],
      [0.966,-4.228,5.641],
      [0.966,-4.228,2.968],
      [4.458,-0.68,2.964],
      [4.458,-0.68,5.588],
      [-3.259,6.293,5.669],
      [-6.594,2.599,5.721],
      [3.251,-6.291,2.953],
      [6.587,-2.603,2.95],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [8,9,7],
      [6,7,9],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [10,3,2],
      [2,11,10],
      [12,5,1],
      [5,12,7],
      [0,13,1],
      [12,1,13],
      [4,8,13],
      [13,0,4],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.594,2.6],[3.251,-6.29]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.28,0.696]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.251,-6.29],[6.587,-2.602]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.27,0.541]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.587,-2.602],[-3.259,6.293]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.28,0.697]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersstraat-29-amsterdam",
  name: "Keizersstraat 29 (Amsterdam)",
  description: "Keizersstraat 29 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00821/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
