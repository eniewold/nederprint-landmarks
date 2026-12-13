// Driekoningenstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167632",
  origin: [121023.12,487448.34],
  groundHeight: 43.674,
  groundSamplePoints: [[1.187,5.835],[0.209,6.06],[2.164,5.61],[1.422,6.858]],
  groundNapM: 0.684,
  parts: [
  {
    vertices: [
      [1.096,-4.888,-0.55],
      [-2.84,-4.122,-0.55],
      [-1.07,4.976,-0.55],
      [2.839,4.078,-0.55],
      [0.73,4.563,-0.55],
      [-0.949,-4.488,-0.55],
      [0.73,4.563,13.636],
      [-1.07,4.976,10.049],
      [2.839,4.078,11.023],
      [-2.84,-4.122,9.903],
      [-0.949,-4.488,13.645],
      [1.096,-4.888,11.129],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.839,4.07],[-1.071,4.969]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.23,0.72],[5.31,7.7,0.58],[8.6,10.99,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.63,
    sill: true,
    ledge: 4.75,
  },
  {
    line: [[-2.84,-4.129],[1.096,-4.895]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.22,0.72],[5.3,7.68,0.58],[8.58,10.96,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "driekoningenstraat-3-amsterdam",
  name: "Driekoningenstraat 3 (Amsterdam)",
  description: "Driekoningenstraat 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/16/TMX7316010203-002936/pano_0004_000009/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003310?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
