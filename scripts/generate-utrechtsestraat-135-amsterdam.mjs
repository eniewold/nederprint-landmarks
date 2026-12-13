// Utrechtsestraat 135 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182863",
  origin: [121767.44,486077.48],
  groundHeight: 44.378,
  groundSamplePoints: [[1.115,-3.739],[-1.307,-4.541],[3.537,-2.937],[1.446,-4.736]],
  groundNapM: 1.388,
  parts: [
  {
    vertices: [
      [-5.318,1.181,-0.55],
      [4.216,3.857,-0.55],
      [5.536,-0.851,-0.55],
      [-3.276,-3.771,-0.55],
      [-3.397,-3.811,-0.55],
      [-4.153,-4.061,-0.55],
      [4.927,1.318,-0.55],
      [-4.65,-1.824,-0.55],
      [-4.153,-4.061,15.255],
      [-3.397,-3.811,15.259],
      [-3.276,-3.771,15.259],
      [5.536,-0.851,15.308],
      [4.216,3.857,15.206],
      [-5.318,1.181,15.025],
      [-4.65,-1.824,16.009],
      [4.927,1.318,16.053],
    ],
    faces: [
      [0,1,6],
      [6,2,3],
      [4,5,7],
      [7,0,6],
      [7,3,4],
      [3,7,6],
      [8,5,4],
      [4,9,8],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [0,13,1],
      [12,1,13],
      [13,0,7],
      [7,14,13],
      [8,7,5],
      [7,8,14],
      [6,15,11],
      [11,2,6],
      [1,12,6],
      [15,6,12],
      [9,10,14],
      [14,8,9],
      [11,15,10],
      [14,10,15],
      [13,14,15],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.318,1.18],[-4.153,-4.062]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.31,3.43,0.581],[4.56,7.18,0.581],[8.19,10.8,0.581],[11.81,14.42,0.581]],
    depth: 0.41,
    arch: 0,
    crown: 15.34,
    sill: false,
    ledge: 4.17,
    top: {"center":2.68,"width":4.29,"peak":17.78,"eave":15.19,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.153,-4.062],[5.535,-0.853]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.92,0.597],[4.11,6.01,0.597],[7.02,8.93,0.597],[9.94,11.84,0.597],[12.85,14.76,0.597]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-135-amsterdam",
  name: "Utrechtsestraat 135 (Amsterdam)",
  description: "Utrechtsestraat 135 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01155/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
