// Kerkstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169050",
  origin: [120746.45,486571.48],
  groundHeight: 44.031,
  groundSamplePoints: [[5.811,5.664],[4.72,6.799],[6.902,4.53],[6.568,6.392]],
  groundNapM: 1.041,
  parts: [
  {
    vertices: [
      [-2.548,-7.026,-0.55],
      [-7.048,-2.349,-0.55],
      [2.655,6.984,-0.55],
      [7.022,2.444,-0.55],
      [2.338,-2.191,-0.55],
      [-1.991,2.514,-0.55],
      [-1.991,2.514,14.874],
      [-1.991,2.514,11.457],
      [2.338,-2.191,11.825],
      [2.338,-2.191,14.856],
      [7.022,2.444,14.881],
      [-7.048,-2.349,11.607],
      [2.655,6.984,14.898],
      [-2.548,-7.026,11.977],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [8,4,3],
      [8,10,9],
      [10,8,3],
      [1,11,7],
      [7,5,1],
      [7,6,12],
      [2,5,7],
      [7,12,2],
      [2,12,10],
      [10,3,2],
      [11,1,0],
      [0,13,11],
      [8,0,4],
      [0,8,13],
      [6,9,10],
      [10,12,6],
      [7,11,8],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.021,2.459],[2.655,6.998]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.25,0.653],[4.44,6.93,0.65],[8.32,10.8,0.65],[11.99,14.48,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.84,
    sill: false,
    ledge: 4.05,
  },
  {
    line: [[-7.049,-2.335],[-2.548,-7.011]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.72,0.665],[3.91,5.6,0.65],[6.61,8.29,0.65],[9.3,10.98,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-18-amsterdam",
  name: "Kerkstraat 18 (Amsterdam)",
  description: "Kerkstraat 18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00156/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
