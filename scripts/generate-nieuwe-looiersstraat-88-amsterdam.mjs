// Nieuwe Looiersstraat 88 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178258",
  origin: [121385.0,485962.54],
  groundHeight: 43.852,
  groundSamplePoints: [[1.132,6.053],[-0.02,6.276],[2.283,5.83],[1.331,7.084]],
  groundNapM: 0.862,
  parts: [
  {
    vertices: [
      [1.433,-5.14,-0.55],
      [-3.181,-4.285,-0.55],
      [-1.428,5.188,-0.55],
      [3.177,4.296,-0.55],
      [-1.335,-4.627,-0.55],
      [-2.671,-1.528,-0.55],
      [3.177,4.296,9.424],
      [-1.428,5.188,9.446],
      [-2.671,-1.528,3.345],
      [-2.671,-1.528,9.33],
      [-0.651,-2.372,3.332],
      [-0.651,-2.372,9.312],
      [1.433,-5.14,9.261],
      [-3.181,-4.285,3.247],
      [-1.335,-4.627,3.25],
      [-1.335,-4.627,9.274],
    ],
    faces: [
      [5,3,0],
      [4,1,5],
      [3,5,2],
      [0,4,5],
      [2,7,6],
      [6,3,2],
      [8,2,5],
      [8,9,7],
      [2,8,7],
      [11,8,10],
      [8,11,9],
      [3,6,12],
      [12,0,3],
      [13,5,1],
      [5,13,8],
      [15,10,14],
      [10,15,11],
      [14,4,0],
      [14,12,15],
      [12,14,0],
      [13,1,4],
      [4,14,13],
      [7,9,11],
      [12,6,11],
      [11,15,12],
      [7,11,6],
      [10,8,13],
      [13,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.178,4.282],[-1.428,5.174]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.34,0.507],[4.42,6.13,0.507],[7.03,8.74,0.507]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.38,
    sill: true,
    ledge: 3.86,
  },
  {
    line: [[-3.18,-4.299],[1.433,-5.153]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.59,0.507]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-looiersstraat-88-amsterdam",
  name: "Nieuwe Looiersstraat 88 (Amsterdam)",
  description: "Nieuwe Looiersstraat 88 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00896/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003914?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
