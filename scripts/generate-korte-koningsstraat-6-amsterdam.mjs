// Korte Koningsstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182686",
  origin: [122008.52,487212.8],
  groundHeight: 44.751,
  groundSamplePoints: [[2.91,3.191],[1.984,4.018],[3.835,2.363],[3.61,3.973]],
  groundNapM: 1.761,
  parts: [
  {
    vertices: [
      [0.159,3.84,-0.55],
      [3.859,0.528,-0.55],
      [-0.176,-3.847,-0.55],
      [-3.846,-0.505,-0.55],
      [0.71,3.346,-0.55],
      [3.231,-0.153,-0.55],
      [3.859,0.528,11.127],
      [0.71,3.346,11.182],
      [0.71,3.346,12.921],
      [0.721,2.165,12.916],
      [-0.176,-3.847,12.861],
      [3.231,-0.153,12.981],
      [0.159,3.84,12.907],
      [-3.846,-0.505,12.767],
    ],
    faces: [
      [4,1,5],
      [5,2,3],
      [3,0,4],
      [4,5,3],
      [4,7,6],
      [6,1,4],
      [8,9,7],
      [5,11,10],
      [10,2,5],
      [13,0,3],
      [0,13,12],
      [13,3,2],
      [2,10,13],
      [1,6,5],
      [11,5,6],
      [0,12,7],
      [7,4,0],
      [8,7,12],
      [7,9,11],
      [11,6,7],
      [10,11,9],
      [12,13,9],
      [9,8,12],
      [10,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.86,0.529],[0.159,3.84]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.12,0.54],[4.75,7.49,0.54],[8.5,11.24,0.54]],
    depth: 0.41,
    arch: 0,
    crown: 12.16,
    sill: false,
    ledge: 4.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-koningsstraat-6-amsterdam",
  name: "Korte Koningsstraat 6 (Amsterdam)",
  description: "Korte Koningsstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01193/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004077?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
