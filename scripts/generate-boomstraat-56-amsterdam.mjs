// Boomstraat 56 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172116",
  origin: [120765.63,488045.3],
  groundHeight: 43.476,
  groundSamplePoints: [[1.354,-4.604],[2.537,-4.249],[0.171,-4.96],[1.656,-5.61]],
  groundNapM: 0.486,
  parts: [
  {
    vertices: [
      [3.333,-2.588,-0.55],
      [-1.401,-4.011,-0.55],
      [-3.358,2.5,-0.55],
      [0.265,3.59,-0.55],
      [0.143,3.997,-0.55],
      [1.253,4.331,-0.55],
      [2.309,0.817,-0.55],
      [-2.417,-0.628,-0.55],
      [3.333,-2.588,10.179],
      [2.309,0.817,12.701],
      [0.143,3.997,10.037],
      [0.265,3.59,10.347],
      [1.253,4.331,10.025],
      [-3.358,2.5,10.386],
      [-1.401,-4.011,10.263],
      [-2.417,-0.628,12.769],
    ],
    faces: [
      [7,0,1],
      [7,2,3],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [6,9,8],
      [8,0,6],
      [10,4,3],
      [3,11,10],
      [4,10,12],
      [12,5,4],
      [2,13,11],
      [11,3,2],
      [8,1,0],
      [1,8,14],
      [14,7,1],
      [7,14,15],
      [5,12,6],
      [9,6,12],
      [13,2,7],
      [7,15,13],
      [8,9,15],
      [15,14,8],
      [12,10,11],
      [15,9,11],
      [11,13,15],
      [12,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.401,-4.023],[3.332,-2.6]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.36,3.64,0.537],[4.61,6.66,0.537],[7.56,9.6,0.537]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.52,
    sill: true,
    ledge: 4.33,
  },
  {
    line: [[0.265,3.578],[-3.358,2.489]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.89,0.72],[4.97,7.07,0.58],[7.97,10.07,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-56-amsterdam",
  name: "Boomstraat 56 (Amsterdam)",
  description: "Boomstraat 56 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00101/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
