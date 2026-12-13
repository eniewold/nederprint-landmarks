// Korte Keizersdwarsstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182796",
  origin: [122013.56,487175.9],
  groundHeight: 44.966,
  groundSamplePoints: [[4.05,-3.936],[5.01,-3.184],[3.091,-4.688],[4.698,-4.762]],
  groundNapM: 1.976,
  parts: [
  {
    vertices: [
      [0.463,-3.632,-0.55],
      [-5.139,1.368,-0.55],
      [-1.302,4.377,-0.55],
      [5.136,-1.369,-0.55],
      [1.297,-4.379,-0.55],
      [1.059,-4.201,-0.55],
      [1.297,-4.379,8.492],
      [5.136,-1.369,8.499],
      [1.059,-4.201,8.49],
      [0.463,-3.632,8.486],
      [-1.302,4.377,8.453],
      [-5.139,1.368,8.446],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [3,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [8,5,4],
      [4,6,8],
      [9,0,5],
      [5,8,9],
      [2,10,3],
      [7,3,10],
      [1,11,2],
      [10,2,11],
      [11,1,0],
      [0,9,11],
      [7,10,9],
      [8,6,7],
      [11,9,10],
      [9,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.298,-4.378],[5.137,-1.369]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.6,0.53],[3.79,5.3,0.53],[6.31,7.81,0.53]],
    depth: 0.41,
    arch: 0,
    crown: 8.45,
    sill: false,
    ledge: 3.12,
  },
  {
    line: [[-1.301,4.377],[-5.139,1.369]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.59,0.53],[3.78,5.27,0.53],[6.28,7.77,0.53]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-keizersdwarsstraat-12-amsterdam",
  name: "Korte Keizersdwarsstraat 12 (Amsterdam)",
  description: "Korte Keizersdwarsstraat 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004073?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
