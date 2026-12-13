// Goudsbloemstraat 79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173307",
  origin: [120789.76,488212.03],
  groundHeight: 43.7,
  groundSamplePoints: [[1.184,-4.898],[0.195,-5.136],[2.173,-4.66],[1.43,-5.919]],
  groundNapM: 0.71,
  parts: [
  {
    vertices: [
      [2.847,-3.099,-0.55],
      [-1.11,-4.051,-0.55],
      [-2.839,3.13,-0.55],
      [1.121,4.071,-0.55],
      [-0.789,3.617,-0.55],
      [0.988,-3.546,-0.55],
      [1.121,4.071,5.694],
      [-0.789,3.617,8.506],
      [-1.11,-4.051,5.241],
      [0.988,-3.546,8.475],
      [2.847,-3.099,5.736],
      [-2.839,3.13,5.348],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,10],
      [9,10,7],
      [9,11,8],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.12,4.06],[-2.839,3.119]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.63,0.72],[4.71,6.05,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.41,
    sill: true,
    ledge: 3.87,
    top: {"center":2.03,"width":2.99,"peak":10.16,"eave":6.26,"form":"hals","depth":0.17},
  },
  {
    line: [[-1.11,-4.062],[2.846,-3.109]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.37,0.72],[4.45,5.8,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-79-amsterdam",
  name: "Goudsbloemstraat 79 (Amsterdam)",
  description: "Goudsbloemstraat 79 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01513/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
