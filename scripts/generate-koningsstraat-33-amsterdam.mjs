// Koningsstraat 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182961",
  origin: [121966.77,487271.42],
  groundHeight: 44.472,
  groundSamplePoints: [[-2.354,2.243],[-0.28,4.307],[-4.429,0.18],[-3.095,2.988]],
  groundNapM: 1.482,
  parts: [
  {
    vertices: [
      [-4.2,-4.08,-0.55],
      [-3.851,-3.729,-0.55],
      [-5.267,-2.558,-0.55],
      [2.746,5.412,-0.55],
      [5.626,3.13,-0.55],
      [-2.66,-5.491,-0.55],
      [4.157,4.295,-0.55],
      [-2.66,-5.491,11.512],
      [5.626,3.13,11.839],
      [2.746,5.412,11.837],
      [-5.267,-2.558,11.807],
      [-3.851,-3.729,14.944],
      [-4.2,-4.08,14.946],
      [4.157,4.295,14.903],
    ],
    faces: [
      [1,3,6],
      [1,4,5],
      [5,0,1],
      [3,1,2],
      [4,1,6],
      [4,8,7],
      [7,5,4],
      [2,10,3],
      [9,3,10],
      [10,2,1],
      [1,11,10],
      [7,0,5],
      [0,7,12],
      [11,1,0],
      [0,12,11],
      [3,9,6],
      [13,6,9],
      [6,13,8],
      [8,4,6],
      [10,11,9],
      [13,9,11],
      [12,7,11],
      [8,13,11],
      [8,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.551,-2.841],[-2.66,-5.491]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.41,0.72],[4.49,6.38,0.58],[7.28,9.18,0.58],[10.08,11.97,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 12.61,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.747,5.413],[-5.551,-2.841]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.43,0.566],[4.51,6.42,0.566],[7.32,9.23,0.566],[10.13,12.04,0.566]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "koningsstraat-33-amsterdam",
  name: "Koningsstraat 33 (Amsterdam)",
  description: "Koningsstraat 33 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track22_Sphere_00007/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004036?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
