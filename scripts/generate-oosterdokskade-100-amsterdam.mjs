// Oosterdokskade 100 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181645",
  origin: [122558.44,487625.64],
  groundHeight: 44.781,
  groundSamplePoints: [[1.144,-7.718],[-0.348,7.417]],
  groundNapM: 1.791,
  parts: [
  {
    vertices: [
      [-0.515,-5.768,-0.55],
      [-2.363,-4.645,-0.55],
      [-3.73,7.057,-0.55],
      [2.226,5.191,-0.55],
      [3.727,-6.925,-0.55],
      [3.632,-7.106,-0.55],
      [-2.363,-4.645,7.338],
      [-0.515,-5.768,7.362],
      [-3.73,7.057,7.347],
      [2.226,5.191,7.43],
      [3.632,-7.106,7.42],
      [3.727,-6.925,7.422],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [4,5,0],
      [1,3,0],
      [6,1,0],
      [0,7,6],
      [6,2,1],
      [2,6,8],
      [2,8,3],
      [9,3,8],
      [7,0,5],
      [5,10,7],
      [4,11,10],
      [10,5,4],
      [3,9,11],
      [11,4,3],
      [7,10,11],
      [8,6,9],
      [11,9,7],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.632,-7.102],[2.226,5.195]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.41,0.673],[4.6,6.74,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.38,
    sill: false,
    ledge: 3.93,
  },
  {
    line: [[-3.729,7.062],[-2.362,-4.64]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.38,0.655],[4.57,6.67,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.226,5.195],[-3.729,7.062]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.39,0.649],[4.58,6.68,0.649]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.515,-5.764],[3.632,-7.102]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.39,0.72],[4.58,6.7,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oosterdokskade-100-amsterdam",
  name: "Oosterdokskade 100 (Amsterdam)",
  description: "Oosterdokskade 100 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001982/pano_0000_000058/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004731?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
