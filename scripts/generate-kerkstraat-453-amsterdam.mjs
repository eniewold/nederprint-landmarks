// Kerkstraat 453 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182629",
  origin: [121895.23,486284.14],
  groundHeight: 44.108,
  groundSamplePoints: [[1.611,-5.178],[0.645,-5.453],[2.576,-4.903],[1.898,-6.188]],
  groundNapM: 1.118,
  parts: [
  {
    vertices: [
      [3.172,-3.329,-0.55],
      [-0.69,-4.428,-0.55],
      [-3.132,3.344,-0.55],
      [0.627,4.478,-0.55],
      [1.287,2.453,-0.55],
      [-2.872,2.515,-0.55],
      [2.25,-0.501,-0.55],
      [-1.556,-1.675,-0.55],
      [1.287,2.453,9.503],
      [1.287,2.453,3.292],
      [-2.872,2.515,3.331],
      [-2.872,2.515,7.93],
      [-1.556,-1.675,13.225],
      [-0.69,-4.428,9.419],
      [0.627,4.478,2.91],
      [-3.132,3.344,3.175],
      [3.172,-3.329,9.327],
      [2.25,-0.501,13.249],
    ],
    faces: [
      [5,2,3],
      [6,0,1],
      [4,7,5],
      [5,3,4],
      [7,6,1],
      [6,7,4],
      [10,11,9],
      [8,9,11],
      [10,5,7],
      [7,12,11],
      [11,10,7],
      [13,7,1],
      [7,13,12],
      [3,14,4],
      [9,4,14],
      [2,15,14],
      [14,3,2],
      [16,1,0],
      [1,16,13],
      [15,2,5],
      [5,10,15],
      [9,8,17],
      [6,4,9],
      [9,17,6],
      [6,17,16],
      [16,0,6],
      [9,14,10],
      [15,10,14],
      [11,12,8],
      [17,8,12],
      [13,17,12],
      [17,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.69,-4.429],[3.172,-3.33]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.6,0.72],[4.68,6.57,0.58],[7.47,9.36,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.0,
    sill: true,
    ledge: 4.12,
  },
  {
    line: [[0.628,4.478],[-3.132,3.343]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.38,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-453-amsterdam",
  name: "Kerkstraat 453 (Amsterdam)",
  description: "Kerkstraat 453 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01296/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
