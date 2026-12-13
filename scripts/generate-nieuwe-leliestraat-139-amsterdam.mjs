// Nieuwe Leliestraat 139 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174426",
  origin: [120406.48,487563.03],
  groundHeight: 43.489,
  groundSamplePoints: [[-2.007,5.061],[-3.234,4.644],[-0.78,5.479],[-2.345,6.055]],
  groundNapM: 0.499,
  parts: [
  {
    vertices: [
      [-4.024,2.939,-0.55],
      [0.885,4.608,-0.55],
      [3.881,-3.456,-0.55],
      [-0.048,-4.793,-0.55],
      [-1.09,-1.989,-0.55],
      [-2.071,-2.323,-0.55],
      [-2.071,-2.323,12.402],
      [0.885,4.608,12.354],
      [-4.024,2.939,12.33],
      [-1.09,-1.989,12.406],
      [-0.048,-4.793,12.445],
      [3.881,-3.456,12.464],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,8,1],
      [7,1,8],
      [8,0,5],
      [5,6,8],
      [6,5,4],
      [4,9,6],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [1,7,2],
      [11,2,7],
      [9,10,11],
      [8,6,9],
      [11,7,9],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.882,4.618],[-4.027,2.948]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.31,0.563],[4.39,6.21,0.563],[7.11,8.94,0.563],[9.84,11.66,0.563]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.3,
    sill: true,
    ledge: 3.83,
  },
  {
    line: [[-0.052,-4.784],[3.878,-3.446]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.34,0.72],[4.42,6.27,0.58],[7.17,9.02,0.58],[9.92,11.77,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-139-amsterdam",
  name: "Nieuwe Leliestraat 139 (Amsterdam)",
  description: "Nieuwe Leliestraat 139 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_003442/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
