// Marnixstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172800",
  origin: [120598.26,488491.79],
  groundHeight: 44.205,
  groundSamplePoints: [[4.56,-1.798],[5.62,0.896],[3.499,-4.491],[5.537,-2.182]],
  groundNapM: 1.215,
  parts: [
  {
    vertices: [
      [-1.185,6.69,-0.55],
      [5.425,4.087,-0.55],
      [1.183,-6.686,-0.55],
      [-5.429,-4.084,-0.55],
      [2.303,5.317,-0.55],
      [-1.925,-5.463,-0.55],
      [2.303,5.317,13.687],
      [-1.185,6.69,9.908],
      [5.425,4.087,10.18],
      [-5.429,-4.084,9.873],
      [-1.925,-5.463,13.669],
      [1.183,-6.686,10.178],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,11],
      [11,2,1],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.182,-6.69],[5.425,4.084]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.89,0.561],[4.97,7.06,0.561],[7.96,10.05,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.69,
    sill: true,
    ledge: 4.41,
  },
  {
    line: [[-1.185,6.687],[-5.429,-4.087]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.75,0.561],[4.83,6.83,0.561],[7.73,9.73,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-16-amsterdam",
  name: "Marnixstraat 16 (Amsterdam)",
  description: "Marnixstraat 16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_001421/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
