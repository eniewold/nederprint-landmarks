// Goudsbloemstraat 83 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173317",
  origin: [120781.8,488210.13],
  groundHeight: 43.812,
  groundSamplePoints: [[1.182,-4.915],[0.132,-5.168],[2.233,-4.662],[1.428,-5.936]],
  groundNapM: 0.822,
  parts: [
  {
    vertices: [
      [2.968,-3.086,-0.55],
      [-1.234,-4.097,-0.55],
      [-2.969,3.11,-0.55],
      [1.236,4.107,-0.55],
      [-0.804,3.623,-0.55],
      [0.988,-3.562,-0.55],
      [1.236,4.107,5.271],
      [-0.804,3.623,8.462],
      [-1.234,-4.097,5.191],
      [0.988,-3.562,8.45],
      [2.968,-3.086,5.35],
      [-2.969,3.11,5.29],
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
      [2,11,4],
      [7,4,11],
      [10,5,0],
      [5,10,9],
      [9,11,8],
      [11,9,7],
      [6,7,10],
      [9,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.236,4.097],[-2.97,3.099]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.12,0.72],[4.2,5.39,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.03,
    sill: true,
    ledge: 3.64,
    top: {"center":2.16,"width":3.24,"peak":10.38,"eave":5.88,"form":"tuit","depth":0.17},
  },
  {
    line: [[-1.235,-4.108],[2.968,-3.097]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.16,0.72],[4.24,5.46,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-83-amsterdam",
  name: "Goudsbloemstraat 83 (Amsterdam)",
  description: "Goudsbloemstraat 83 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01514/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
