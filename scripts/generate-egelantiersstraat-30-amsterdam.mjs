// Egelantiersstraat 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169257",
  origin: [120748.11,487822.97],
  groundHeight: 43.459,
  groundSamplePoints: [[3.838,1.51],[4.195,0.603],[3.481,2.417],[4.815,1.894]],
  groundNapM: 0.469,
  parts: [
  {
    vertices: [
      [3.297,-0.792,-0.55],
      [-1.867,-2.822,-0.55],
      [-3.296,0.807,-0.55],
      [1.87,2.837,-0.55],
      [-0.893,1.751,-0.55],
      [0.534,-1.878,-0.55],
      [1.87,2.837,6.002],
      [-0.893,1.751,10.215],
      [-1.867,-2.822,6.543],
      [0.534,-1.878,10.249],
      [3.297,-0.792,6.035],
      [-3.296,0.807,6.508],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,10],
      [9,10,7],
      [9,11,8],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.296,-0.799],[1.868,2.83]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.09,0.72],[4.28,6.09,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 6.73,
    sill: false,
    ledge: 3.61,
  },
  {
    line: [[-3.297,0.799],[-1.869,-2.83]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.34,0.72],[4.53,6.59,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-30-amsterdam",
  name: "Egelantiersstraat 30 (Amsterdam)",
  description: "Egelantiersstraat 30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
