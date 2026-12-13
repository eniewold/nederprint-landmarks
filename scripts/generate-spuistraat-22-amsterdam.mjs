// Spuistraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179350",
  origin: [121354.97,487771.53],
  groundHeight: 43.827,
  groundSamplePoints: [[1.592,3.351],[-0.713,4.132],[3.897,2.569],[1.929,4.345]],
  groundNapM: 0.837,
  parts: [
  {
    vertices: [
      [-3.45,3.619,-0.55],
      [5.77,0.494,-0.55],
      [2.52,-3.444,-0.55],
      [2.444,-3.382,-0.55],
      [-4.899,-1.152,-0.55],
      [-4.286,0.867,-0.55],
      [3.93,-1.736,-0.55],
      [-3.45,3.619,13.073],
      [-4.286,0.867,17.465],
      [-4.899,-1.152,13.472],
      [2.444,-3.382,13.439],
      [2.52,-3.444,13.366],
      [3.93,-1.736,17.229],
      [5.77,0.494,13.102],
    ],
    faces: [
      [6,0,1],
      [3,6,2],
      [3,4,5],
      [5,6,3],
      [6,5,0],
      [7,0,5],
      [5,8,7],
      [9,5,4],
      [5,9,8],
      [11,3,2],
      [3,11,10],
      [6,12,11],
      [11,2,6],
      [0,7,1],
      [13,1,7],
      [10,4,3],
      [4,10,9],
      [1,13,6],
      [12,6,13],
      [10,11,12],
      [10,8,9],
      [8,10,12],
      [7,8,12],
      [12,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.519,-3.43],[5.769,0.509]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.96,0.555],[5.04,7.33,0.555],[8.23,10.53,0.555],[11.43,13.73,0.555]],
    depth: 0.41,
    arch: 0,
    crown: 14.37,
    sill: true,
    ledge: 4.48,
    top: {"center":2.55,"width":4.03,"peak":17.16,"eave":14.22,"form":"tuit","depth":0.17},
  },
  {
    line: [[5.769,0.509],[-3.452,3.635]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.79,0.575],[4.87,7.04,0.575],[7.94,10.11,0.575],[11.01,13.19,0.575]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-22-amsterdam",
  name: "Spuistraat 22 (Amsterdam)",
  description: "Spuistraat 22 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00227/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
