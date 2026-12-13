// Lauriergracht 132 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168993",
  origin: [120350.25,487154.81],
  groundHeight: 43.362,
  groundSamplePoints: [[-3.672,-1.521],[-4.43,0.317],[-2.913,-3.358],[-4.642,-1.921]],
  groundNapM: 0.372,
  parts: [
  {
    vertices: [
      [-3.94,2.656,-0.55],
      [0.907,4.657,-0.55],
      [3.939,-2.686,-0.55],
      [-0.905,-4.693,-0.55],
      [-1.423,3.695,-0.55],
      [1.826,-3.561,-0.55],
      [0.907,4.657,7.375],
      [-1.423,3.695,12.205],
      [-0.905,-4.693,6.661],
      [1.826,-3.561,12.248],
      [3.939,-2.686,7.867],
      [-3.94,2.656,7.061],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [4,7,6],
      [6,1,4],
      [8,3,5],
      [5,9,8],
      [1,6,2],
      [10,2,6],
      [8,0,3],
      [0,8,11],
      [10,5,2],
      [5,10,9],
      [0,11,4],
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
    line: [[-3.941,2.669],[-0.907,-4.68]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,4.15,0.601],[5.23,7.07,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.71,
    sill: true,
    ledge: 4.67,
  },
  {
    line: [[0.906,4.67],[-3.941,2.669]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.47,0.569],[5.55,7.71,0.569]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.907,-4.68],[3.938,-2.673]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.6,0.569],[5.68,7.98,0.569]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-132-amsterdam",
  name: "Lauriergracht 132 (Amsterdam)",
  description: "Lauriergracht 132 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004136?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
