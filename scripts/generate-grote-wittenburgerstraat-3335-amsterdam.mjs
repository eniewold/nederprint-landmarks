// Grote Wittenburgerstraat 33–35 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180573",
  origin: [123194.09,487105.68],
  groundHeight: 43.944,
  groundSamplePoints: [[-4.984,4.968],[-7.961,1.984],[-2.007,7.952],[-5.728,5.709]],
  groundNapM: 0.954,
  parts: [
  {
    vertices: [
      [-9.903,-2.022,-0.55],
      [-9.847,-1.967,-0.55],
      [-9.926,-1.888,-0.55],
      [1.926,9.993,-0.55],
      [9.991,1.963,-0.55],
      [-1.915,-9.974,-0.55],
      [-1.915,-9.974,14.102],
      [9.991,1.963,14.107],
      [1.926,9.993,14.081],
      [-9.926,-1.888,14.076],
      [-9.847,-1.967,14.076],
      [-9.903,-2.022,14.076],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [1,9,2],
      [9,1,10],
      [11,0,5],
      [5,6,11],
      [3,8,4],
      [7,4,8],
      [11,10,0],
      [1,0,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.916,-9.984],[9.99,1.953]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.65,0.647],[3.84,5.48,0.647],[6.49,8.13,0.647],[9.14,10.77,0.647],[11.78,13.42,0.647]],
    depth: 0.41,
    arch: 0,
    crown: 14.06,
    sill: false,
    ledge: 3.17,
  },
  {
    line: [[1.925,9.983],[-9.982,-1.954]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.64,0.647],[3.83,5.47,0.647],[6.48,8.11,0.647],[9.12,10.75,0.647],[11.76,13.4,0.647]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-wittenburgerstraat-3335-amsterdam",
  name: "Grote Wittenburgerstraat 33–35 (Amsterdam)",
  description: "Grote Wittenburgerstraat 33–35 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01292/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003765?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
