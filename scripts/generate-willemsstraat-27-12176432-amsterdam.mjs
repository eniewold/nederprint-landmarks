// Willemsstraat 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176432",
  origin: [120857.12,488277.54],
  groundHeight: 43.243,
  groundSamplePoints: [[4.013,0.898],[3.305,4.075],[4.72,-2.279],[5.038,1.127]],
  groundNapM: 0.253,
  parts: [
  {
    vertices: [
      [4.109,-5.737,-0.55],
      [-1.281,-6.938,-0.55],
      [-4.111,5.77,-0.55],
      [1.279,6.97,-0.55],
      [-3.083,5.998,-0.55],
      [0.357,6.764,-0.55],
      [1.815,-6.248,-0.55],
      [-3.083,5.998,13.563],
      [-4.111,5.77,12.045],
      [1.815,-6.248,16.294],
      [4.109,-5.737,12.915],
      [1.279,6.97,12.149],
      [-1.281,-6.938,11.72],
      [0.357,6.764,13.507],
      [-0.743,3.846,16.116],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [6,5,0],
      [1,4,6],
      [5,6,4],
      [2,8,4],
      [7,4,8],
      [10,6,0],
      [6,10,9],
      [3,11,0],
      [10,0,11],
      [12,2,1],
      [2,12,8],
      [4,7,13],
      [13,5,4],
      [5,13,11],
      [11,3,5],
      [12,1,6],
      [6,9,12],
      [7,14,13],
      [9,10,14],
      [13,14,11],
      [10,11,14],
      [12,9,14],
      [14,7,8],
      [8,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.28,6.959],[-4.11,5.759]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.35,3.31,0.595],[4.29,6.25,0.58],[7.3,9.26,0.58],[10.02,11.98,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.89,
    sill: true,
    ledge: 4.01,
  },
  {
    line: [[-1.281,-6.949],[4.11,-5.749]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.6,0.595],[4.68,6.72,0.58],[7.62,9.66,0.58],[10.56,12.6,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-27-12176432-amsterdam",
  name: "Willemsstraat 27 (Amsterdam)",
  description: "Willemsstraat 27 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00259/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
