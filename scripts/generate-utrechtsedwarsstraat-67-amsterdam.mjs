// Utrechtsedwarsstraat 67 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178515",
  origin: [121734.47,486069.46],
  groundHeight: 44.501,
  groundSamplePoints: [[1.345,-5.159],[0.174,-5.497],[2.516,-4.82],[1.636,-6.168]],
  groundNapM: 1.511,
  parts: [
  {
    vertices: [
      [-3.269,3.373,-0.55],
      [1.355,4.424,-0.55],
      [3.313,-3.183,-0.55],
      [-1.371,-4.537,-0.55],
      [-2.776,1.314,-0.55],
      [1.809,2.658,-0.55],
      [-3.269,3.373,9.301],
      [-2.776,1.314,9.349],
      [1.809,2.658,12.461],
      [1.809,2.658,9.286],
      [-2.776,1.314,12.201],
      [-1.371,-4.537,12.36],
      [1.355,4.424,9.245],
      [3.313,-3.183,12.626],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [7,10,9],
      [8,9,10],
      [7,4,3],
      [7,11,10],
      [11,7,3],
      [0,6,12],
      [12,1,0],
      [1,12,5],
      [9,5,12],
      [11,3,2],
      [2,13,11],
      [9,8,13],
      [2,5,9],
      [9,13,2],
      [6,7,9],
      [9,12,6],
      [10,11,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.372,-4.539],[3.312,-3.185]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.91,0.53],[4.1,5.97,0.53],[6.98,8.85,0.53],[9.86,11.73,0.53]],
    depth: 0.41,
    arch: 0,
    crown: 12.37,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-67-amsterdam",
  name: "Utrechtsedwarsstraat 67 (Amsterdam)",
  description: "Utrechtsedwarsstraat 67 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01419/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
