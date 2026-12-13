// Korte Keizersdwarsstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182615",
  origin: [122017.4,487178.91],
  groundHeight: 44.952,
  groundSamplePoints: [[4.052,-3.936],[5.013,-3.183],[3.091,-4.689],[4.699,-4.762]],
  groundNapM: 1.962,
  parts: [
  {
    vertices: [
      [1.296,-4.379,-0.55],
      [-5.142,1.367,-0.55],
      [-1.298,4.379,-0.55],
      [4.305,-0.622,-0.55],
      [4.901,-1.191,-0.55],
      [5.141,-1.367,-0.55],
      [4.901,-1.191,8.502],
      [4.305,-0.622,8.499],
      [5.141,-1.367,8.503],
      [-1.298,4.379,8.468],
      [-5.142,1.367,8.461],
      [1.296,-4.379,8.497],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [3,7,4],
      [6,4,7],
      [4,6,5],
      [8,5,6],
      [2,9,3],
      [7,3,9],
      [10,1,0],
      [0,11,10],
      [1,10,2],
      [9,2,10],
      [11,0,5],
      [5,8,11],
      [9,10,11],
      [6,7,11],
      [11,8,6],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.297,-4.379],[5.141,-1.367]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.61,0.53],[3.8,5.3,0.53],[6.31,7.82,0.53]],
    depth: 0.41,
    arch: 0,
    crown: 8.46,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[-1.297,4.38],[-5.141,1.367]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.59,0.53],[3.78,5.28,0.53],[6.29,7.78,0.53]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-keizersdwarsstraat-10-amsterdam",
  name: "Korte Keizersdwarsstraat 10 (Amsterdam)",
  description: "Korte Keizersdwarsstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004073?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
