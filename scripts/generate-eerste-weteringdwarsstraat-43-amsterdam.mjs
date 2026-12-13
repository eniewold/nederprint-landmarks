// Eerste Weteringdwarsstraat 43 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177122",
  origin: [121040.77,486129.25],
  groundHeight: 43.862,
  groundSamplePoints: [[-1.217,-5.34],[-0.172,-5.595],[-1.466,-6.36],[-2.512,-6.105]],
  groundNapM: 0.872,
  parts: [
  {
    vertices: [
      [-0.201,4.1,-0.55],
      [3.016,3.298,-0.55],
      [1.193,-4.542,-0.55],
      [-2.99,-3.522,-0.55],
      [-1.136,4.45,-0.55],
      [-0.188,4.151,-0.55],
      [1.198,3.751,-0.55],
      [-0.71,-4.078,-0.55],
      [3.016,3.298,8.523],
      [1.198,3.751,11.427],
      [-2.99,-3.522,8.303],
      [-0.71,-4.078,11.424],
      [1.193,-4.542,8.387],
      [-1.136,4.45,8.191],
      [-0.188,4.151,9.509],
      [-0.201,4.1,9.51],
    ],
    faces: [
      [7,1,2],
      [0,7,3],
      [0,4,5],
      [1,7,6],
      [4,0,3],
      [6,7,0],
      [6,9,8],
      [8,1,6],
      [10,3,7],
      [7,11,10],
      [1,8,12],
      [12,2,1],
      [13,4,3],
      [3,10,13],
      [12,7,2],
      [7,12,11],
      [4,13,5],
      [14,5,13],
      [5,14,0],
      [15,0,14],
      [0,15,6],
      [9,6,15],
      [10,9,15],
      [15,14,13],
      [9,10,11],
      [10,15,13],
      [12,8,11],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.989,-3.518],[1.194,-4.538]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.24,0.72],[4.32,5.96,0.58],[6.86,8.51,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.15,
    sill: true,
    ledge: 3.76,
    top: {"center":2.15,"width":3.23,"peak":11.54,"eave":9.0,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.017,3.304],[-0.2,4.105]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.48,0.72],[4.56,6.38,0.58],[7.28,9.09,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-43-amsterdam",
  name: "Eerste Weteringdwarsstraat 43 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 43 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track20_Sphere_00019/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
