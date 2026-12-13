// Koestraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178458",
  origin: [121695.66,487240.66],
  groundHeight: 43.618,
  groundSamplePoints: [[-3.294,-6.262],[-4.249,-5.758],[-2.339,-6.765],[-3.784,-7.191]],
  groundNapM: 0.628,
  parts: [
  {
    vertices: [
      [-0.754,-6.074,-0.55],
      [-4.573,-4.061,-0.55],
      [0.779,6.088,-0.55],
      [4.575,4.028,-0.55],
      [3.59,2.162,-0.55],
      [0.414,-3.858,-0.55],
      [-3.398,-1.832,-0.55],
      [-0.204,4.224,-0.55],
      [-0.204,4.224,13.623],
      [-3.398,-1.832,13.332],
      [-3.398,-1.832,13.678],
      [0.779,6.088,10.589],
      [4.575,4.028,10.56],
      [3.59,2.162,13.597],
      [-4.573,-4.061,9.852],
      [-0.754,-6.074,9.87],
      [0.414,-3.858,13.33],
      [0.414,-3.858,13.651],
    ],
    faces: [
      [5,0,1],
      [4,7,3],
      [7,2,3],
      [6,5,1],
      [7,4,6],
      [5,6,4],
      [9,7,6],
      [9,10,8],
      [7,9,8],
      [11,2,7],
      [7,8,11],
      [2,11,12],
      [12,3,2],
      [3,12,4],
      [13,4,12],
      [14,6,1],
      [6,14,9],
      [14,1,0],
      [0,15,14],
      [17,9,16],
      [9,17,10],
      [4,13,16],
      [16,5,4],
      [17,16,13],
      [5,16,15],
      [15,0,5],
      [11,8,13],
      [13,12,11],
      [8,10,13],
      [17,13,10],
      [15,16,9],
      [9,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.574,4.029],[0.779,6.089]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.64,0.72],[3.83,5.43,0.65],[6.44,8.04,0.65],[9.05,10.65,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.29,
    sill: false,
    ledge: 3.16,
  },
  {
    line: [[-4.574,-4.061],[-0.755,-6.074]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.3,0.72],[4.49,6.69,0.65],[7.7,9.91,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "koestraat-6-amsterdam",
  name: "Koestraat 6 (Amsterdam)",
  description: "Koestraat 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004023?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
