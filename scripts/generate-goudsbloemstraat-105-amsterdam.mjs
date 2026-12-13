// Goudsbloemstraat 105 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172489",
  origin: [120730.5,488196.64],
  groundHeight: 43.577,
  groundSamplePoints: [[-3.815,-0.886],[-4.38,1.581],[-3.249,-3.353],[-4.838,-1.121]],
  groundNapM: 0.587,
  parts: [
  {
    vertices: [
      [-3.63,4.361,-0.55],
      [1.365,5.535,-0.55],
      [3.618,-4.366,-0.55],
      [-1.368,-5.508,-0.55],
      [1.365,5.535,11.165],
      [-3.63,4.361,11.048],
      [3.618,-4.366,11.178],
      [-1.368,-5.508,11.061],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[1.364,5.524],[-3.63,4.35]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.75,3.13,0.558],[3.71,5.24,0.558],[6.23,7.77,0.558],[8.95,10.49,0.558]],
    depth: 0.41,
    arch: 0,
    crown: 11.03,
    sill: true,
    ledge: 3.43,
  },
  {
    line: [[-3.63,4.35],[-1.368,-5.519]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.02,0.593],[5.1,7.29,0.58],[8.19,10.38,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-105-amsterdam",
  name: "Goudsbloemstraat 105 (Amsterdam)",
  description: "Goudsbloemstraat 105 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01349/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
