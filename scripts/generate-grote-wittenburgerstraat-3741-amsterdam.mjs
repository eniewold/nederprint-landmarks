// Grote Wittenburgerstraat 37–41 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180571",
  origin: [123205.47,487117.64],
  groundHeight: 43.88,
  groundSamplePoints: [[-1.482,7.929],[-2.226,8.671],[-7.435,1.961],[-8.178,2.702]],
  groundNapM: 0.89,
  parts: [
  {
    vertices: [
      [-9.454,-1.967,-0.55],
      [2.45,9.971,-0.55],
      [9.249,3.199,-0.55],
      [3.538,-2.527,-0.55],
      [4.799,-3.79,-0.55],
      [-1.389,-9.997,-0.55],
      [4.799,-3.79,14.159],
      [3.538,-2.527,14.161],
      [-1.389,-9.997,14.156],
      [2.45,9.971,14.173],
      [-9.454,-1.967,14.167],
      [9.249,3.199,14.164],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,6],
      [6,4,3],
      [4,6,8],
      [8,5,4],
      [10,1,0],
      [1,10,9],
      [1,9,11],
      [11,2,1],
      [2,11,7],
      [7,3,2],
      [8,0,5],
      [0,8,10],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.537,-2.538],[9.249,3.189]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.66,0.609],[3.85,5.5,0.609],[6.51,8.16,0.609],[9.17,10.82,0.609],[11.83,13.48,0.609]],
    depth: 0.41,
    arch: 0,
    crown: 14.12,
    sill: false,
    ledge: 3.18,
  },
  {
    line: [[9.249,3.189],[2.45,9.96]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.66,0.676],[3.85,5.5,0.65],[6.51,8.16,0.65],[9.17,10.82,0.65],[11.83,13.49,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.45,9.96],[-9.455,-1.977]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.66,0.647],[3.85,5.5,0.647],[6.51,8.16,0.647],[9.17,10.83,0.647],[11.84,13.49,0.647]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-wittenburgerstraat-3741-amsterdam",
  name: "Grote Wittenburgerstraat 37–41 (Amsterdam)",
  description: "Grote Wittenburgerstraat 37–41 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003765?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
