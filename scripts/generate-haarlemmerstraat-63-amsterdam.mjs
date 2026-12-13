// Haarlemmerstraat 63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175133",
  origin: [121335.91,488121.32],
  groundHeight: 44.927,
  groundSamplePoints: [[-2.824,3.25],[-1.915,4.884],[-3.734,1.616],[-3.742,3.76]],
  groundNapM: 1.937,
  parts: [
  {
    vertices: [
      [0.175,5.856,-0.55],
      [4.432,1.525,-0.55],
      [0.738,-5.136,-0.55],
      [-4.383,-2.336,-0.55],
      [-5.199,-1.916,-0.55],
      [-4.264,-0.235,-0.55],
      [-3.462,-0.681,-0.55],
      [2.158,3.838,-0.55],
      [-1.996,-3.641,-0.55],
      [-3.462,-0.681,14.807],
      [-4.264,-0.235,13.535],
      [0.175,5.856,14.796],
      [-5.199,-1.916,13.536],
      [-4.383,-2.336,14.809],
      [-1.996,-3.641,18.579],
      [0.738,-5.136,14.09],
      [4.432,1.525,14.081],
      [2.158,3.838,18.56],
    ],
    faces: [
      [8,1,2],
      [3,4,5],
      [6,0,7],
      [6,1,8],
      [6,3,5],
      [1,6,7],
      [3,6,8],
      [5,10,6],
      [9,6,10],
      [11,0,6],
      [6,9,11],
      [10,5,4],
      [4,12,10],
      [12,4,3],
      [3,13,12],
      [15,8,2],
      [8,15,14],
      [13,3,8],
      [8,14,13],
      [1,16,2],
      [15,2,16],
      [0,11,7],
      [17,7,11],
      [7,17,16],
      [16,1,7],
      [9,17,11],
      [9,10,12],
      [17,9,14],
      [9,12,13],
      [13,14,9],
      [15,16,14],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.431,1.53],[0.174,5.862]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.32,0.638],[4.4,6.3,0.58],[7.2,9.1,0.58],[10.0,11.9,0.58],[12.8,14.7,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.34,
    sill: true,
    ledge: 3.84,
    top: {"center":3.04,"width":4.99,"peak":18.45,"eave":15.19,"form":"tuit","depth":0.17},
  },
  {
    line: [[0.174,5.862],[-3.463,-0.675]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.36,0.573],[4.44,6.37,0.573],[7.27,9.19,0.573],[10.09,12.02,0.573],[12.92,14.85,0.573]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerstraat-63-amsterdam",
  name: "Haarlemmerstraat 63 (Amsterdam)",
  description: "Haarlemmerstraat 63 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02190/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003783?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
