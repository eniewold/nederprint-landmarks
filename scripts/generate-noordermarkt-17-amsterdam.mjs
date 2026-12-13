// Noordermarkt 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176943",
  origin: [120927.38,488139.68],
  groundHeight: 43.975,
  groundSamplePoints: [[2.429,-8.291],[1.235,-8.606],[3.623,-7.976],[2.697,-9.307]],
  groundNapM: 0.985,
  parts: [
  {
    vertices: [
      [4.472,-6.344,-0.55],
      [-0.304,-7.603,-0.55],
      [-3.446,4.031,-0.55],
      [-0.926,4.523,-0.55],
      [1.372,5.131,-0.55],
      [-1.208,4.468,-0.55],
      [1.987,-6.999,-0.55],
      [-0.926,4.523,13.992],
      [-1.208,4.468,14.387],
      [1.372,5.131,10.718],
      [4.472,-6.344,10.851],
      [-3.446,4.031,11.074],
      [-0.304,-7.603,10.939],
      [1.987,-6.999,14.392],
    ],
    faces: [
      [6,3,0],
      [3,4,0],
      [5,1,2],
      [3,6,5],
      [1,5,6],
      [5,8,7],
      [7,3,5],
      [3,7,9],
      [9,4,3],
      [4,9,0],
      [10,0,9],
      [12,2,1],
      [2,12,11],
      [12,1,6],
      [6,13,12],
      [10,6,0],
      [6,10,13],
      [2,11,5],
      [8,5,11],
      [7,8,10],
      [10,9,7],
      [13,10,8],
      [13,11,12],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.303,-7.616],[4.473,-6.356]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.24,0.537],[5.32,7.72,0.537],[8.62,11.02,0.537]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.66,
    sill: true,
    ledge: 4.76,
    top: {"center":2.47,"width":3.86,"peak":14.24,"eave":11.51,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.472,-6.344],[1.372,5.131]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,4.17,0.573],[5.25,7.57,0.573],[8.47,10.79,0.573]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "noordermarkt-17-amsterdam",
  name: "Noordermarkt 17 (Amsterdam)",
  description: "Noordermarkt 17 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track34_Sphere_00014/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003891?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
