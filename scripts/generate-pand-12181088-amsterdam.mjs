// Pand 12181088 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181088",
  origin: [122539.47,486134.21],
  groundHeight: 43.244,
  groundSamplePoints: [[-1.519,4.616],[0.124,5.159],[-3.161,4.074],[-1.848,5.613]],
  groundNapM: 0.254,
  parts: [
  {
    vertices: [
      [-4.384,2.252,-0.55],
      [2.186,4.423,-0.55],
      [4.373,-2.262,-0.55],
      [-2.196,-4.411,-0.55],
      [2.186,4.423,3.253],
      [-4.384,2.252,3.235],
      [4.373,-2.262,3.132],
      [-2.196,-4.411,3.114],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.19,4.42],[-4.38,2.249]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.55,0.533]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.193,-4.413],[4.377,-2.265]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.45,0.533]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.377,-2.265],[2.19,4.42]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.47,0.542]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181088-amsterdam",
  name: "Pand 12181088 (Amsterdam)",
  description: "Pand 12181088 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0000_000568/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
