// Conradstraat 471 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170788",
  origin: [123953.78,487209.42],
  groundHeight: 43.815,
  groundSamplePoints: [[-4.584,4.55],[-11.644,-2.492],[2.476,11.593],[-5.326,5.294]],
  groundNapM: 0.825,
  parts: [
  {
    vertices: [
      [-17.75,-10.49,-0.55],
      [10.489,17.682,-0.55],
      [17.7,10.432,-0.55],
      [-9.99,-17.189,-0.55],
      [-11.149,-17.007,-0.55],
      [14.176,13.975,-0.55],
      [-14.048,-14.144,-0.55],
      [10.489,17.682,4.446],
      [-17.75,-10.49,4.493],
      [-14.048,-14.144,6.834],
      [17.7,10.432,4.501],
      [14.176,13.975,6.799],
      [-9.99,-17.189,4.524],
      [-11.149,-17.007,4.96],
    ],
    faces: [
      [6,1,5],
      [5,2,3],
      [3,4,6],
      [1,6,0],
      [5,3,6],
      [0,8,7],
      [7,1,0],
      [8,0,6],
      [6,9,8],
      [5,11,10],
      [10,2,5],
      [10,3,2],
      [3,10,12],
      [12,4,3],
      [4,12,13],
      [13,6,4],
      [6,13,9],
      [1,7,5],
      [11,5,7],
      [10,11,12],
      [13,12,9],
      [11,9,12],
      [8,9,7],
      [11,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.991,-17.191],[17.699,10.43]],
    margin: 0.44,
    bays: 18,
    entrance: 0,
    storeys: [[0.53,4.07,0.557]],
    depth: 0.41,
    arch: 0,
    crown: 4.71,
    sill: false,
    ledge: null,
  },
  {
    line: [[17.699,10.43],[10.489,17.68]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.19,0.598],[3.2,4.3,0.598]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[10.489,17.68],[-17.751,-10.491]],
    margin: 0.44,
    bays: 18,
    entrance: -1,
    storeys: [[0.53,4.01,0.566]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-17.751,-10.491],[-11.149,-17.008]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.27,0.552],[3.35,4.45,0.552]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "conradstraat-471-amsterdam",
  name: "Conradstraat 471 (Amsterdam)",
  description: "Conradstraat 471 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 18 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003128?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
