// Boerensteeg 1–3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571049",
  origin: [121721.91,487171.14],
  groundHeight: 43.375,
  groundSamplePoints: [[-1.817,-3.772],[-3.796,-2.797],[0.162,-4.747],[-2.281,-4.714]],
  groundNapM: 0.385,
  parts: [
  {
    vertices: [
      [-4.943,-0.727,-0.55],
      [-4.828,-0.469,-0.55],
      [-5.055,-0.345,-0.55],
      [-2.82,4.536,-0.55],
      [5.306,0.519,-0.55],
      [4.814,-0.302,-0.55],
      [2.737,-4.511,-0.55],
      [-3.8,2.395,-0.55],
      [4.079,-1.791,-0.55],
      [5.306,0.519,11.5],
      [-2.82,4.536,12.186],
      [4.814,-0.302,13.042],
      [4.079,-1.791,15.713],
      [-3.8,2.395,15.969],
      [-5.055,-0.345,11.168],
      [2.737,-4.511,10.878],
      [-4.943,-0.727,10.706],
      [-4.828,-0.469,11.156],
    ],
    faces: [
      [1,2,7],
      [5,3,4],
      [1,6,0],
      [3,5,7],
      [6,1,8],
      [8,7,5],
      [7,8,1],
      [3,10,9],
      [9,4,3],
      [4,9,5],
      [11,5,9],
      [5,11,8],
      [12,8,11],
      [10,3,7],
      [7,13,10],
      [14,7,2],
      [7,14,13],
      [8,12,15],
      [15,6,8],
      [16,0,6],
      [6,15,16],
      [17,2,1],
      [2,17,14],
      [16,1,0],
      [1,16,17],
      [9,10,11],
      [13,12,10],
      [11,10,12],
      [17,16,15],
      [15,12,13],
      [13,14,17],
      [17,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.178,-0.611],[2.737,-4.511]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.2,0.527],[5.28,7.64,0.527],[8.54,10.9,0.527]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.54,
    sill: true,
    ledge: 4.72,
  },
  {
    line: [[-2.82,4.537],[-5.178,-0.611]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.35,0.607],[4.43,6.29,0.58],[7.19,9.04,0.58],[9.94,11.8,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boerensteeg-13-amsterdam",
  name: "Boerensteeg 1–3 (Amsterdam)",
  description: "Boerensteeg 1–3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002967?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
