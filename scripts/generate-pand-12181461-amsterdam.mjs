// Pand 12181461 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181461",
  origin: [122778.06,486210.63],
  groundHeight: 43.037,
  groundSamplePoints: [[-0.922,3.43],[0.665,3.953],[-2.51,2.908],[-1.25,4.428]],
  groundNapM: 0.047,
  parts: [
  {
    vertices: [
      [3.788,-0.618,-0.55],
      [0.004,-1.8,-0.55],
      [0.342,-2.886,-0.55],
      [-2.045,-3.631,-0.55],
      [-2.384,-2.545,-0.55],
      [-3.677,1.102,-0.55],
      [2.672,3.192,-0.55],
      [0.342,-2.886,2.415],
      [0.004,-1.8,2.447],
      [-2.045,-3.631,2.382],
      [-2.384,-2.545,2.413],
      [3.788,-0.618,2.5],
      [2.672,3.192,2.611],
      [-3.677,1.102,2.519],
    ],
    faces: [
      [4,2,3],
      [1,5,6],
      [6,0,1],
      [2,4,1],
      [5,1,4],
      [1,8,7],
      [7,2,1],
      [9,3,2],
      [2,7,9],
      [9,4,3],
      [4,9,10],
      [6,12,11],
      [11,0,6],
      [5,13,6],
      [12,6,13],
      [10,5,4],
      [5,10,13],
      [8,1,0],
      [0,11,8],
      [9,7,10],
      [12,13,8],
      [8,11,12],
      [8,10,7],
      [10,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.675,3.193],[-3.675,1.103]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.85,0.514]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.006,-1.799],[3.791,-0.617]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181461-amsterdam",
  name: "Pand 12181461 (Amsterdam)",
  description: "Pand 12181461 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/09/01/TMX7316010203-001903/pano_0000_000822/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
