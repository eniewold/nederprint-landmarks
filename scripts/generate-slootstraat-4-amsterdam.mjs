// Slootstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174634",
  origin: [120411.87,487760.45],
  groundHeight: 43.775,
  groundSamplePoints: [[0.396,2.906],[1.206,2.643],[-0.414,3.168],[0.72,3.904]],
  groundNapM: 0.785,
  parts: [
  {
    vertices: [
      [-1.548,-1.13,-0.55],
      [-1.636,2.137,-0.55],
      [1.602,1.086,-0.55],
      [1.576,-2.153,-0.55],
      [-1.548,-1.13,2.279],
      [1.576,-2.153,2.597],
      [1.602,1.086,3.683],
      [-1.636,2.137,3.35],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.599,1.096],[-1.64,2.147]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.66,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.3,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.573,-2.143],[1.599,1.096]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.551,-1.12],[1.573,-2.143]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.88,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.64,2.147],[-1.551,-1.12]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.98,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "slootstraat-4-amsterdam",
  name: "Slootstraat 4 (Amsterdam)",
  description: "Slootstraat 4 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004953?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
