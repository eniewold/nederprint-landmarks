// Plantage Muidergracht 67 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181280",
  origin: [122538.77,486538.78],
  groundHeight: 43.436,
  groundSamplePoints: [[-4.033,-7.089],[-5.227,-6.415],[-2.839,-7.763],[-4.549,-8.003]],
  groundNapM: 0.446,
  parts: [
  {
    vertices: [
      [0.987,7.282,-0.55],
      [5.751,4.566,-0.55],
      [-0.981,-7.246,-0.55],
      [-5.757,-4.55,-0.55],
      [-3.018,-6.096,-0.55],
      [-3.865,-5.618,-0.55],
      [3.431,5.889,-0.55],
      [3.431,5.889,16.191],
      [0.987,7.282,12.085],
      [5.751,4.566,12.097],
      [-0.981,-7.246,11.994],
      [-5.757,-4.55,12.17],
      [-1.738,-3.084,14.905],
      [-1.738,-3.084,16.185],
      [-3.146,-3.801,14.927],
      [-3.865,-5.618,15.341],
      [-3.018,-6.096,15.579],
      [-1.705,-4.266,15.237],
    ],
    faces: [
      [0,5,3],
      [5,0,6],
      [4,1,2],
      [5,6,4],
      [1,4,6],
      [0,8,6],
      [7,6,8],
      [6,7,9],
      [9,1,6],
      [1,9,10],
      [10,2,1],
      [8,0,3],
      [3,11,8],
      [12,13,14],
      [15,5,4],
      [4,16,15],
      [10,4,2],
      [4,10,16],
      [11,3,5],
      [5,15,11],
      [13,12,17],
      [9,7,13],
      [16,10,17],
      [9,13,17],
      [9,17,10],
      [11,15,14],
      [14,13,7],
      [14,8,11],
      [8,14,7],
      [15,16,14],
      [12,14,17],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.757,-4.565],[-0.981,-7.261]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.5,0.592],[4.58,6.54,0.58],[7.44,9.4,0.58],[10.3,12.26,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.9,
    sill: true,
    ledge: 4.02,
    top: {"center":2.74,"width":4.4,"peak":15.38,"eave":12.75,"form":"tuit","depth":0.17},
  },
  {
    line: [[5.751,4.552],[0.986,7.267]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.48,0.592],[4.56,6.51,0.58],[7.41,9.35,0.58],[10.25,12.2,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-67-amsterdam",
  name: "Plantage Muidergracht 67 (Amsterdam)",
  description: "Plantage Muidergracht 67 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track24_Sphere_00116/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004540?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
