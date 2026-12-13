// Hoogte Kadijk 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181640",
  origin: [122780.3,486999.05],
  groundHeight: 45.579,
  groundSamplePoints: [[-5.423,-6.981],[-7.398,-5.869],[-3.448,-8.093],[-5.938,-7.896]],
  groundNapM: 2.589,
  parts: [
  {
    vertices: [
      [0.802,8.029,-0.55],
      [8.708,3.589,-0.55],
      [-0.809,-8.017,-0.55],
      [-4.249,-5.99,-0.55],
      [-4.3,-6.051,-0.55],
      [-8.708,-3.571,-0.55],
      [8.708,3.589,14.672],
      [0.802,8.029,14.676],
      [-8.708,-3.571,14.813],
      [-4.3,-6.051,14.812],
      [-4.249,-5.99,14.811],
      [-0.809,-8.017,14.81],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,4],
      [9,4,10],
      [11,3,2],
      [3,11,10],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.71,-3.581],[-0.811,-8.028]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.07,0.655],[4.26,6.04,0.65],[7.05,8.83,0.65],[9.84,11.62,0.65],[12.63,14.41,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.77,
    sill: false,
    ledge: 3.31,
  },
  {
    line: [[8.706,3.579],[0.8,8.018]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.76,0.656],[3.95,5.71,0.65],[6.72,8.47,0.65],[9.48,11.23,0.65],[12.24,14.0,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-25-amsterdam",
  name: "Hoogte Kadijk 25 (Amsterdam)",
  description: "Hoogte Kadijk 25 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00273/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
