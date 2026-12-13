// Westermarkt 62 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168591",
  origin: [120751.08,487538.4],
  groundHeight: 44.668,
  groundSamplePoints: [[0.118,2.17],[1.6,2.087],[-1.363,2.253],[0.177,3.218]],
  groundNapM: 1.678,
  parts: [
  {
    vertices: [
      [2.928,-0.976,-0.55],
      [-3.0,-0.645,-0.55],
      [-2.919,0.996,-0.55],
      [3.008,0.663,-0.55],
      [-3.0,-0.645,4.353],
      [2.928,-0.976,4.28],
      [3.008,0.663,3.16],
      [-2.919,0.996,3.231],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.006,0.656],[-2.92,0.988]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.86,0.628]],
    depth: 0.41,
    arch: 0,
    crown: 3.5,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-62-amsterdam",
  name: "Westermarkt 62 (Amsterdam)",
  description: "Westermarkt 62 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03246/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004853?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
