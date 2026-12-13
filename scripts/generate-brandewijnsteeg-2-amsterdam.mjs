// Brandewijnsteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181810",
  origin: [121928.81,487336.2],
  groundHeight: 44.697,
  groundSamplePoints: [[6.295,-5.777],[4.475,-7.764],[8.115,-3.79],[7.069,-6.486]],
  groundNapM: 1.707,
  parts: [
  {
    vertices: [
      [-8.92,0.778,-0.55],
      [-1.66,8.886,-0.55],
      [8.938,-0.891,-0.55],
      [1.658,-8.84,-0.55],
      [-5.242,4.886,-0.55],
      [5.513,-4.632,-0.55],
      [-1.66,8.886,12.177],
      [-5.242,4.886,16.346],
      [1.658,-8.84,11.837],
      [5.513,-4.632,16.164],
      [8.938,-0.891,12.226],
      [-8.92,0.778,12.163],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [6,1,4],
      [4,7,6],
      [5,9,8],
      [8,3,5],
      [1,6,2],
      [10,2,6],
      [8,0,3],
      [0,8,11],
      [11,4,0],
      [4,11,7],
      [2,10,5],
      [9,5,10],
      [8,9,7],
      [7,11,8],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.659,-8.84],[8.939,-0.891]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.46,0.525],[4.54,6.48,0.525],[7.38,9.31,0.525],[10.21,12.15,0.525]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.79,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "brandewijnsteeg-2-amsterdam",
  name: "Brandewijnsteeg 2 (Amsterdam)",
  description: "Brandewijnsteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003014?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
