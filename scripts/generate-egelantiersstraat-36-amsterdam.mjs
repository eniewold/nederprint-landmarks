// Egelantiersstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173690",
  origin: [120743.82,487833.88],
  groundHeight: 43.573,
  groundSamplePoints: [[-1.218,3.09],[-2.509,2.582],[0.073,3.598],[-1.603,4.067]],
  groundNapM: 0.583,
  parts: [
  {
    vertices: [
      [-3.305,0.825,-0.55],
      [1.859,2.858,-0.55],
      [3.305,-0.814,-0.55],
      [-1.861,-2.845,-0.55],
      [0.652,-1.857,-0.55],
      [-0.715,1.844,-0.55],
      [3.305,-0.814,6.044],
      [1.859,2.858,6.19],
      [-0.715,1.844,10.135],
      [-3.305,0.825,6.126],
      [-1.861,-2.845,6.221],
      [0.652,-1.857,10.109],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [1,7,6],
      [6,2,1],
      [5,8,7],
      [7,1,5],
      [9,0,3],
      [3,10,9],
      [0,9,5],
      [8,5,9],
      [10,3,4],
      [4,11,10],
      [6,4,2],
      [4,6,11],
      [9,11,8],
      [11,9,10],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.858,2.85],[-3.306,0.818]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.66,0.597],[4.74,6.25,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.89,
    sill: true,
    ledge: 4.18,
    top: {"center":2.77,"width":4.47,"peak":10.12,"eave":6.74,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.303,-0.821],[1.858,2.85]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.6,0.72],[4.68,6.16,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.306,0.818],[-1.862,-2.852]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.64,0.72],[4.72,6.23,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-36-amsterdam",
  name: "Egelantiersstraat 36 (Amsterdam)",
  description: "Egelantiersstraat 36 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
