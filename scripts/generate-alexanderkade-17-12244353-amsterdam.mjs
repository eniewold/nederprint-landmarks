// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244353",
  origin: [123269.27,486322.46],
  groundHeight: 43.981,
  groundSamplePoints: [[0.437,3.922],[1.158,3.842],[-0.283,4.003],[0.554,4.966]],
  groundNapM: 0.991,
  parts: [
  {
    vertices: [
      [-1.156,2.741,-0.55],
      [1.725,2.42,-0.55],
      [1.148,-2.748,-0.55],
      [-1.734,-2.427,-0.55],
      [1.725,2.42,2.409],
      [-1.156,2.741,2.408],
      [1.148,-2.748,2.538],
      [-1.734,-2.427,2.537],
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
    line: [[1.729,2.42],[-1.153,2.741]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.74,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244353-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
