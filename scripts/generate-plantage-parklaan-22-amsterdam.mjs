// Plantage Parklaan 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181514",
  origin: [122539.08,486819.2],
  groundHeight: 43.859,
  groundSamplePoints: [[-5.156,2.79],[-6.185,1.354],[-4.126,4.226],[-6.009,3.402]],
  groundNapM: 0.869,
  parts: [
  {
    vertices: [
      [-6.117,-0.855,-0.55],
      [-1.999,4.89,-0.55],
      [6.939,-0.488,-0.55],
      [5.384,-3.199,-0.55],
      [1.686,-1.265,-0.55],
      [-0.134,-4.453,-0.55],
      [-1.999,4.89,17.861],
      [-6.117,-0.855,17.165],
      [-0.134,-4.453,17.772],
      [1.686,-1.265,18.102],
      [5.384,-3.199,18.487],
      [6.939,-0.488,18.768],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [7,1,0],
      [1,7,6],
      [7,0,5],
      [5,8,7],
      [4,9,8],
      [8,5,4],
      [9,4,3],
      [3,10,9],
      [2,11,10],
      [10,3,2],
      [1,6,2],
      [11,2,6],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.999,4.876],[-6.118,-0.869]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.73,0.544],[3.92,5.65,0.544],[6.66,8.4,0.544],[9.41,11.14,0.544],[12.15,13.89,0.544],[14.9,16.64,0.544]],
    depth: 0.41,
    arch: 0,
    crown: 17.28,
    sill: false,
    ledge: 3.25,
  },
  {
    line: [[5.384,-3.213],[6.938,-0.501]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.93,0.72],[4.12,6.06,0.65],[7.07,9.01,0.65],[10.02,11.96,0.65],[12.97,14.91,0.65],[15.92,17.85,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.135,-4.467],[1.686,-1.279]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.81,0.72],[4.0,5.82,0.65],[6.83,8.65,0.65],[9.66,11.48,0.65],[12.49,14.31,0.65],[15.32,17.15,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.686,-1.279],[5.384,-3.213]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.88,0.72],[4.07,5.96,0.65],[6.97,8.86,0.65],[9.87,11.75,0.65],[12.76,14.65,0.65],[15.66,17.55,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-parklaan-22-amsterdam",
  name: "Plantage Parklaan 22 (Amsterdam)",
  description: "Plantage Parklaan 22 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01065/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004541?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
