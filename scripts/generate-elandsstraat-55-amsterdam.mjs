// Elandsstraat 55 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169876",
  origin: [120539.73,487083.25],
  groundHeight: 43.805,
  groundSamplePoints: [[-3.355,-1.521],[-4.128,0.322],[-2.581,-3.364],[-4.323,-1.927]],
  groundNapM: 0.815,
  parts: [
  {
    vertices: [
      [-2.988,2.986,-0.55],
      [-1.479,3.691,-0.55],
      [0.586,4.701,-0.55],
      [3.631,-2.745,-0.55],
      [-0.562,-4.697,-0.55],
      [-3.529,2.37,-0.55],
      [-2.862,2.698,-0.55],
      [1.618,-3.682,-0.55],
      [-1.535,3.664,-0.55],
      [0.586,4.701,7.984],
      [-1.479,3.691,11.69],
      [3.631,-2.745,8.221],
      [-1.535,3.664,11.791],
      [-3.529,2.37,7.88],
      [-0.562,-4.697,7.789],
      [1.618,-3.682,11.802],
      [-2.988,2.986,9.115],
      [-2.862,2.698,9.118],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [6,0,8],
      [7,1,3],
      [4,6,7],
      [1,7,8],
      [8,7,6],
      [1,10,9],
      [9,2,1],
      [2,9,3],
      [11,3,9],
      [8,12,10],
      [10,1,8],
      [14,5,4],
      [5,14,13],
      [11,7,3],
      [7,11,15],
      [16,0,6],
      [6,17,16],
      [5,13,6],
      [17,6,13],
      [0,16,8],
      [12,8,16],
      [14,4,7],
      [7,15,14],
      [10,12,11],
      [11,9,10],
      [15,11,12],
      [17,15,12],
      [12,16,17],
      [15,13,14],
      [13,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.586,4.714],[-3.657,2.687]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.508],[3.9,5.5,0.508],[6.51,8.12,0.508]],
    depth: 0.26,
    arch: 0,
    crown: 8.76,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.657,2.687],[-0.563,-4.684]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.67,0.604],[3.86,5.44,0.604],[6.45,8.02,0.604]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-55-amsterdam",
  name: "Elandsstraat 55 (Amsterdam)",
  description: "Elandsstraat 55 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
