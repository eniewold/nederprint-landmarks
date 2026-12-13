// Pand 12181382 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181382",
  origin: [122827.88,486225.29],
  groundHeight: 43.015,
  groundSamplePoints: [[-1.296,4.151],[-2.839,3.669],[0.247,4.633],[-1.609,5.153]],
  groundNapM: 0.025,
  parts: [
  {
    vertices: [
      [2.19,3.825,-0.55],
      [3.977,-1.903,-0.55],
      [-2.194,-3.83,-0.55],
      [-3.983,1.898,-0.55],
      [-2.194,-3.83,2.499],
      [3.977,-1.903,2.512],
      [-3.983,1.898,3.23],
      [2.19,3.825,3.243],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.192,3.826],[-3.98,1.899]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.52,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.192,-3.829],[3.98,-1.902]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.89,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181382-amsterdam",
  name: "Pand 12181382 (Amsterdam)",
  description: "Pand 12181382 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/09/01/TMX7316010203-001903/pano_0000_000833/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
