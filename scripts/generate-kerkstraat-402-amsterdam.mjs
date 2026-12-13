// Kerkstraat 402 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182809",
  origin: [121875.64,486256.67],
  groundHeight: 44.3,
  groundSamplePoints: [[-2.002,6.65],[-2.994,6.354],[-1.01,6.947],[-2.303,7.656]],
  groundNapM: 1.31,
  parts: [
  {
    vertices: [
      [3.508,-4.971,-0.55],
      [-0.225,-5.986,-0.55],
      [-3.6,4.764,-0.55],
      [0.368,5.951,-0.55],
      [-1.657,5.345,-0.55],
      [3.038,-3.335,-0.55],
      [-0.8,-4.151,-0.55],
      [0.368,5.951,9.282],
      [-1.657,5.345,13.925],
      [-0.8,-4.151,9.699],
      [-0.225,-5.986,4.828],
      [3.508,-4.971,4.931],
      [3.038,-3.335,9.247],
      [-3.6,4.764,9.22],
      [0.489,-2.106,13.893],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [6,2,4],
      [6,5,1],
      [5,6,4],
      [4,8,7],
      [7,3,4],
      [10,6,1],
      [6,10,9],
      [10,1,0],
      [0,11,10],
      [5,12,11],
      [11,0,5],
      [13,2,6],
      [6,9,13],
      [3,7,12],
      [12,5,3],
      [2,13,4],
      [8,4,13],
      [9,12,14],
      [12,9,10],
      [12,10,11],
      [12,7,14],
      [8,14,7],
      [14,13,9],
      [13,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.368,5.95],[-3.599,4.764]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,2.7,0.72],[3.89,5.26,0.65],[6.27,7.65,0.65],[8.66,10.04,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.4,
    sill: false,
    ledge: 2.94,
    top: {"center":2.07,"width":3.06,"peak":13.81,"eave":10.25,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.224,-5.986],[3.509,-4.971]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.8,0.72],[3.99,5.51,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-402-amsterdam",
  name: "Kerkstraat 402 (Amsterdam)",
  description: "Kerkstraat 402 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01301/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
