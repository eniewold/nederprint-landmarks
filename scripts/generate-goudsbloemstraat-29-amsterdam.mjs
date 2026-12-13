// Goudsbloemstraat 29 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177315",
  origin: [120888.5,488233.32],
  groundHeight: 43.687,
  groundSamplePoints: [[-1.567,6.584],[-0.188,6.914],[-2.945,6.255],[-1.811,7.606]],
  groundNapM: 0.697,
  parts: [
  {
    vertices: [
      [-4.011,4.622,-0.55],
      [1.505,5.942,-0.55],
      [4.042,-4.569,-0.55],
      [-1.537,-5.915,-0.55],
      [-3.539,2.617,-0.55],
      [1.981,3.97,-0.55],
      [2.223,2.969,-0.55],
      [-3.293,1.572,-0.55],
      [-4.011,4.622,10.327],
      [-3.539,2.617,13.935],
      [1.505,5.942,10.362],
      [1.981,3.97,13.912],
      [2.223,2.969,12.39],
      [-1.537,-5.915,12.241],
      [4.042,-4.569,12.281],
      [-3.293,1.572,12.349],
    ],
    faces: [
      [5,0,1],
      [7,6,2],
      [2,3,7],
      [0,5,4],
      [4,6,7],
      [6,4,5],
      [8,0,4],
      [4,9,8],
      [0,8,1],
      [10,1,8],
      [1,10,5],
      [11,5,10],
      [5,11,12],
      [12,6,5],
      [13,3,2],
      [2,14,13],
      [13,7,3],
      [7,13,15],
      [15,4,7],
      [4,15,9],
      [6,12,14],
      [14,2,6],
      [8,9,10],
      [11,10,9],
      [15,12,11],
      [11,9,15],
      [15,13,14],
      [14,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.505,5.931],[-4.01,4.612]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.81,0.608],[4.61,7.05,0.608],[7.89,10.32,0.608]],
    depth: 0.41,
    arch: 0,
    crown: 11.24,
    sill: false,
    ledge: 4.05,
    top: {"center":2.84,"width":4.59,"peak":17.44,"eave":11.09,"form":"hals","depth":0.17},
  },
  {
    line: [[-1.537,-5.925],[4.042,-4.58]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.87,0.613],[4.06,5.89,0.613],[6.9,8.73,0.613],[9.74,11.58,0.613]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-29-amsterdam",
  name: "Goudsbloemstraat 29 (Amsterdam)",
  description: "Goudsbloemstraat 29 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01493/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
