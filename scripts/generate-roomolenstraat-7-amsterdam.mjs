// Roomolenstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175331",
  origin: [121297.56,487933.08],
  groundHeight: 43.632,
  groundSamplePoints: [[3.282,4.871],[4.126,4.249],[2.437,5.493],[3.904,5.716]],
  groundNapM: 0.642,
  parts: [
  {
    vertices: [
      [-1.111,-5.066,-0.55],
      [-4.068,-2.856,-0.55],
      [0.794,5.022,-0.55],
      [4.172,2.534,-0.55],
      [-0.091,-3.599,-0.55],
      [-1.318,-4.911,-0.55],
      [-3.469,-1.885,-0.55],
      [-3.469,-1.885,11.715],
      [4.172,2.534,11.694],
      [0.794,5.022,11.743],
      [-3.469,-1.885,3.194],
      [-0.292,-3.496,3.447],
      [-0.292,-3.496,11.676],
      [-0.091,-3.599,16.988],
      [-0.091,-3.599,11.674],
      [-0.292,-3.496,16.904],
      [-4.068,-2.856,3.283],
      [-1.318,-4.911,3.573],
      [-1.318,-4.911,16.965],
      [-1.111,-5.066,17.064],
    ],
    faces: [
      [2,3,4],
      [4,0,5],
      [5,1,6],
      [6,2,4],
      [4,5,6],
      [2,9,8],
      [8,3,2],
      [10,2,6],
      [10,7,9],
      [2,10,9],
      [7,10,11],
      [11,12,7],
      [12,15,14],
      [13,14,15],
      [3,8,14],
      [14,4,3],
      [10,6,1],
      [1,16,10],
      [16,1,5],
      [5,17,16],
      [17,5,0],
      [17,19,18],
      [19,17,0],
      [14,13,19],
      [0,4,14],
      [14,19,0],
      [12,11,17],
      [12,18,15],
      [18,12,17],
      [9,7,12],
      [14,8,12],
      [9,12,8],
      [10,16,17],
      [17,11,10],
      [19,13,15],
      [15,18,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.17,2.54],[0.792,5.028]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.24,0.72],[5.32,7.72,0.58],[8.62,11.02,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.66,
    sill: true,
    ledge: 4.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "roomolenstraat-7-amsterdam",
  name: "Roomolenstraat 7 (Amsterdam)",
  description: "Roomolenstraat 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004414?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
