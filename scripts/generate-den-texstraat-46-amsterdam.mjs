// Den Texstraat 46 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168037",
  origin: [121496.0,485756.01],
  groundHeight: 44.102,
  groundSamplePoints: [[0.903,8.288],[-0.639,8.441],[2.445,8.136],[1.006,9.333]],
  groundNapM: 1.112,
  parts: [
  {
    vertices: [
      [2.534,-6.44,-0.55],
      [1.559,-6.342,-0.55],
      [-3.239,-5.68,-0.55],
      [-3.36,-7.133,-0.55],
      [-3.759,-7.092,-0.55],
      [-2.313,7.252,-0.55],
      [3.855,6.642,-0.55],
      [2.534,-6.44,13.778],
      [3.855,6.642,14.031],
      [-3.239,-5.68,13.765],
      [1.559,-6.342,13.775],
      [-2.313,7.252,14.013],
      [-3.759,-7.092,13.735],
      [-3.36,-7.133,13.737],
    ],
    faces: [
      [5,1,2],
      [2,3,4],
      [1,6,0],
      [2,4,5],
      [6,1,5],
      [6,8,7],
      [7,0,6],
      [9,2,1],
      [1,10,9],
      [12,5,4],
      [5,12,11],
      [12,4,3],
      [3,13,12],
      [2,9,13],
      [13,3,2],
      [5,11,6],
      [8,6,11],
      [10,1,0],
      [0,7,10],
      [12,13,9],
      [7,8,10],
      [9,10,11],
      [11,12,9],
      [8,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.854,6.64],[-2.314,7.25]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.83,0.646],[4.91,7.12,0.58],[8.02,10.23,0.58],[11.13,13.33,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.97,
    sill: true,
    ledge: 4.35,
  },
  {
    line: [[-3.239,-5.68],[2.534,-6.44]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.76,0.62],[4.84,6.99,0.58],[7.89,10.05,0.58],[10.95,13.1,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "den-texstraat-46-amsterdam",
  name: "Den Texstraat 46 (Amsterdam)",
  description: "Den Texstraat 46 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00869/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003243?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
