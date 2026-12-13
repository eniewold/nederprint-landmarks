// Nieuwegrachtje 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181208",
  origin: [122391.2,487087.18],
  groundHeight: 43.497,
  groundSamplePoints: [[4.966,4.975],[4.043,5.819],[5.888,4.132],[5.674,5.75]],
  groundNapM: 0.507,
  parts: [
  {
    vertices: [
      [2.211,5.653,-0.55],
      [5.9,2.278,-0.55],
      [-2.246,-5.763,-0.55],
      [-5.843,-2.158,-0.55],
      [-4.499,-0.855,-0.55],
      [-0.957,-4.49,-0.55],
      [2.211,5.653,13.109],
      [-4.499,-0.855,3.71],
      [-4.499,-0.855,12.996],
      [-0.957,-4.49,3.686],
      [-0.957,-4.49,13.014],
      [-5.843,-2.158,2.263],
      [5.9,2.278,13.131],
      [-2.246,-5.763,2.287],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,8,6],
      [0,4,7],
      [7,6,0],
      [10,7,9],
      [7,10,8],
      [3,11,4],
      [7,4,11],
      [0,6,1],
      [12,1,6],
      [9,5,1],
      [9,12,10],
      [12,9,1],
      [11,3,2],
      [2,13,11],
      [13,2,5],
      [5,9,13],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.899,2.292],[2.21,5.666]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.09,0.544],[4.28,6.32,0.544],[7.33,9.38,0.544],[10.39,12.43,0.544]],
    depth: 0.41,
    arch: 0,
    crown: 13.07,
    sill: false,
    ledge: 3.61,
  },
  {
    line: [[-5.844,-2.145],[-2.246,-5.749]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.0,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwegrachtje-4-amsterdam",
  name: "Nieuwegrachtje 4 (Amsterdam)",
  description: "Nieuwegrachtje 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003869?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
