// Hazenstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174533",
  origin: [120419.62,487089.31],
  groundHeight: 43.319,
  groundSamplePoints: [[-2.885,7.129],[-0.074,8.271],[-5.696,5.987],[-3.28,8.102]],
  groundNapM: 0.329,
  parts: [
  {
    vertices: [
      [-7.998,3.581,-0.55],
      [3.246,8.15,-0.55],
      [5.337,3.721,-0.55],
      [4.364,3.263,-0.55],
      [7.4,-4.359,-0.55],
      [-2.327,-8.188,-0.55],
      [3.246,8.15,3.609],
      [-7.998,3.581,3.655],
      [-2.327,-8.188,3.757],
      [4.364,3.263,3.652],
      [5.337,3.721,3.647],
      [7.4,-4.359,3.718],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [10,3,2],
      [3,10,9],
      [1,6,2],
      [10,2,6],
      [11,5,4],
      [5,11,8],
      [3,9,4],
      [11,4,9],
      [7,8,9],
      [10,6,9],
      [11,9,8],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.328,-8.175],[7.399,-4.346]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.04,0.509]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.68,
    sill: true,
    ledge: null,
  },
  {
    line: [[7.399,-4.346],[4.364,3.275]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.99,0.615]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.245,8.163],[-7.998,3.594]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.94,0.582]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-12-amsterdam",
  name: "Hazenstraat 12 (Amsterdam)",
  description: "Hazenstraat 12 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
