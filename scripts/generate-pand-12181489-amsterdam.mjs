// Pand 12181489 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181489",
  origin: [122615.05,486997.95],
  groundHeight: 44.794,
  groundSamplePoints: [[1.932,3.322],[1.126,3.791],[2.737,2.853],[2.46,4.229]],
  groundNapM: 1.804,
  parts: [
  {
    vertices: [
      [0.36,-3.088,-0.55],
      [-2.867,-1.21,-0.55],
      [-0.358,3.104,-0.55],
      [2.865,1.228,-0.55],
      [-2.867,-1.21,2.589],
      [0.36,-3.088,2.647],
      [2.865,1.228,2.666],
      [-0.358,3.104,2.608],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.864,1.217],[-0.359,3.093]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.359,3.093],[-2.869,-1.221]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.92,0.543]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.869,-1.221],[0.358,-3.098]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181489-amsterdam",
  name: "Pand 12181489 (Amsterdam)",
  description: "Pand 12181489 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/13/TMX7316010203-002934/pano_0007_000013/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
