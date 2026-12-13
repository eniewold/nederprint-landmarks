// Eerste Weteringdwarsstraat 39 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177119",
  origin: [121032.62,486131.27],
  groundHeight: 43.854,
  groundSamplePoints: [[-1.297,-5.352],[-0.287,-5.598],[-1.546,-6.372],[-0.536,-6.618]],
  groundNapM: 0.864,
  parts: [
  {
    vertices: [
      [1.041,-4.538,-0.55],
      [-2.996,-3.553,-0.55],
      [-1.159,4.346,-0.55],
      [1.827,3.603,-0.55],
      [2.008,4.383,-0.55],
      [3.054,4.122,-0.55],
      [1.101,3.784,-0.55],
      [-0.772,-4.095,-0.55],
      [1.827,3.603,10.452],
      [1.101,3.784,11.616],
      [2.008,4.383,10.455],
      [3.054,4.122,8.776],
      [1.041,-4.538,8.747],
      [-1.159,4.346,8.338],
      [-2.996,-3.553,8.429],
      [-0.772,-4.095,11.652],
    ],
    faces: [
      [1,2,6],
      [3,4,5],
      [3,0,7],
      [7,1,6],
      [0,3,5],
      [7,6,3],
      [6,9,8],
      [8,3,6],
      [8,4,3],
      [4,8,10],
      [4,10,11],
      [11,5,4],
      [5,11,12],
      [12,0,5],
      [13,2,1],
      [1,14,13],
      [2,13,6],
      [9,6,13],
      [14,1,7],
      [7,15,14],
      [12,7,0],
      [7,12,15],
      [14,15,9],
      [9,13,14],
      [8,9,15],
      [11,10,8],
      [15,12,8],
      [11,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.996,-3.548],[1.042,-4.533]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.39,0.72],[4.47,6.22,0.58],[7.12,8.87,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.51,
    sill: true,
    ledge: 3.91,
  },
  {
    line: [[1.827,3.609],[-1.159,4.352]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.33,0.72],[4.41,6.13,0.58],[7.03,8.74,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-39-amsterdam",
  name: "Eerste Weteringdwarsstraat 39 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 39 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
