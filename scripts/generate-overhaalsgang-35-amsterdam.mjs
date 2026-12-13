// Overhaalsgang 3–5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180978",
  origin: [123041.16,486876.63],
  groundHeight: 44.857,
  groundSamplePoints: [[-2.95,-3.968],[-0.365,-5.508],[-3.487,-4.87],[-0.903,-6.41]],
  groundNapM: 1.867,
  parts: [
  {
    vertices: [
      [2.908,-5.889,-0.55],
      [-7.429,0.27,-0.55],
      [-5.598,3.336,-0.55],
      [-3.786,2.255,-0.55],
      [-1.778,5.621,-0.55],
      [6.739,0.554,-0.55],
      [-7.429,0.27,5.605],
      [2.908,-5.889,5.552],
      [-1.778,5.621,5.466],
      [-3.786,2.255,5.534],
      [6.739,0.554,5.423],
      [-5.598,3.336,5.543],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,10],
      [10,5,4],
      [5,10,0],
      [7,0,10],
      [2,11,9],
      [9,3,2],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.427,0.271],[2.91,-5.888]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.48,0.663],[3.67,4.88,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 5.52,
    sill: false,
    ledge: 3.0,
  },
  {
    line: [[2.91,-5.888],[6.742,0.555]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.43,0.574],[3.62,4.77,0.574]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-5.596,3.338],[-7.427,0.271]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.48,0.72],[3.67,4.88,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.775,5.623],[-3.783,2.257]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.45,0.72],[3.64,4.8,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "overhaalsgang-35-amsterdam",
  name: "Overhaalsgang 3–5 (Amsterdam)",
  description: "Overhaalsgang 3–5 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00695/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005854?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
