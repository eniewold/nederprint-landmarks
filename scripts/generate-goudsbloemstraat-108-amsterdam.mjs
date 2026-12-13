// Goudsbloemstraat 108 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240310",
  origin: [120669.91,488202.55],
  groundHeight: 43.17,
  groundSamplePoints: [[-1.791,7.449],[-0.527,7.753],[-3.056,7.145],[-2.037,8.47]],
  groundNapM: 0.18,
  parts: [
  {
    vertices: [
      [4.012,-5.518,-0.55],
      [-1.044,-6.736,-0.55],
      [-4.005,5.539,-0.55],
      [1.054,6.757,-0.55],
      [-3.526,3.556,-0.55],
      [1.425,5.22,-0.55],
      [4.012,-5.518,13.881],
      [1.425,5.22,11.433],
      [1.425,5.22,13.862],
      [-4.005,5.539,11.398],
      [-3.526,3.556,11.487],
      [-3.103,4.608,13.869],
      [-3.103,4.608,11.442],
      [-3.526,3.556,13.872],
      [1.054,6.757,11.364],
      [-1.044,-6.736,13.89],
    ],
    faces: [
      [5,2,3],
      [4,5,0],
      [0,1,4],
      [2,5,4],
      [7,8,6],
      [0,5,7],
      [7,6,0],
      [9,2,4],
      [4,10,9],
      [11,12,10],
      [10,13,11],
      [2,9,14],
      [14,3,2],
      [10,4,1],
      [10,15,13],
      [15,10,1],
      [6,1,0],
      [1,6,15],
      [3,14,5],
      [7,5,14],
      [12,11,8],
      [8,7,12],
      [15,6,13],
      [11,13,8],
      [8,13,6],
      [9,10,12],
      [7,14,12],
      [9,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.044,-6.747],[4.012,-5.528]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.565],[4.47,6.71,0.565],[7.72,9.95,0.565],[10.96,13.2,0.565]],
    depth: 0.41,
    arch: 0,
    crown: 13.84,
    sill: false,
    ledge: 3.8,
  },
  {
    line: [[1.054,6.745],[-4.005,5.528]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.66,0.565],[3.85,5.46,0.565],[6.47,8.09,0.565],[9.1,10.71,0.565]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-108-amsterdam",
  name: "Goudsbloemstraat 108 (Amsterdam)",
  description: "Goudsbloemstraat 108 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01360/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
