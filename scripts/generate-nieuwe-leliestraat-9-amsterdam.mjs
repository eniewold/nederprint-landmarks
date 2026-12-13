// Nieuwe Leliestraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174503",
  origin: [120690.99,487661.64],
  groundHeight: 43.802,
  groundSamplePoints: [[-2.323,6.577],[-0.984,7.049],[-3.663,6.104],[-2.673,7.567]],
  groundNapM: 0.812,
  parts: [
  {
    vertices: [
      [0.724,6.28,-0.55],
      [0.806,6.254,-0.55],
      [4.569,-4.402,-0.55],
      [-0.788,-6.294,-0.55],
      [-4.551,4.367,-0.55],
      [-4.5,4.439,-0.55],
      [1.99,-5.312,-0.55],
      [-1.955,5.336,-0.55],
      [0.806,6.254,11.156],
      [0.724,6.28,11.253],
      [-1.955,5.336,15.252],
      [-4.5,4.439,11.401],
      [4.569,-4.402,11.393],
      [1.99,-5.312,15.245],
      [-4.551,4.367,11.296],
      [-0.788,-6.294,11.043],
    ],
    faces: [
      [6,1,2],
      [4,6,3],
      [7,4,5],
      [1,7,0],
      [7,1,6],
      [7,6,4],
      [0,9,8],
      [8,1,0],
      [7,10,9],
      [9,0,7],
      [5,11,7],
      [10,7,11],
      [1,8,2],
      [12,2,8],
      [12,6,2],
      [6,12,13],
      [14,5,4],
      [5,14,11],
      [15,4,3],
      [4,15,14],
      [15,3,6],
      [6,13,15],
      [8,9,10],
      [13,12,10],
      [8,10,12],
      [11,13,10],
      [13,11,14],
      [13,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.804,6.248],[-4.553,4.359]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.608],[4.0,5.78,0.608],[6.79,8.56,0.608],[9.57,11.35,0.608]],
    depth: 0.41,
    arch: 0,
    crown: 11.99,
    sill: false,
    ledge: 3.33,
    top: {"center":2.84,"width":4.6,"peak":15.19,"eave":11.84,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.789,-6.3],[4.567,-4.409]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.84,0.608],[4.03,5.83,0.608],[6.84,8.63,0.608],[9.64,11.44,0.608]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-9-amsterdam",
  name: "Nieuwe Leliestraat 9 (Amsterdam)",
  description: "Nieuwe Leliestraat 9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track08_Sphere_00011/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
