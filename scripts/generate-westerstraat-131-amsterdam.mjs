// Westerstraat 131 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174513",
  origin: [120659.73,487905.8],
  groundHeight: 43.332,
  groundSamplePoints: [[1.486,-4.361],[2.939,-3.865],[0.033,-4.857],[1.825,-5.355]],
  groundNapM: 0.342,
  parts: [
  {
    vertices: [
      [-3.949,2.077,-0.55],
      [1.838,4.126,-0.55],
      [3.956,-2.08,-0.55],
      [-1.856,-4.062,-0.55],
      [-3.399,2.271,-0.55],
      [-1.101,-3.805,-0.55],
      [1.838,4.126,6.073],
      [-3.399,2.271,3.479],
      [-3.399,2.271,6.124],
      [-1.101,-3.805,3.552],
      [-1.101,-3.805,6.1],
      [-1.856,-4.062,3.381],
      [3.956,-2.08,6.051],
      [-3.949,2.077,3.354],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [7,8,6],
      [1,4,7],
      [7,6,1],
      [8,7,9],
      [9,10,8],
      [11,3,5],
      [5,9,11],
      [1,6,12],
      [12,2,1],
      [13,0,3],
      [3,11,13],
      [0,13,4],
      [7,4,13],
      [9,5,2],
      [9,12,10],
      [12,9,2],
      [11,9,7],
      [7,13,11],
      [6,8,10],
      [10,12,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.856,-4.075],[3.956,-2.092]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.09,0.643],[4.17,5.35,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 5.99,
    sill: true,
    ledge: 3.61,
  },
  {
    line: [[1.838,4.114],[-3.95,2.064]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.1,0.643],[4.18,5.37,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-131-amsterdam",
  name: "Westerstraat 131 (Amsterdam)",
  description: "Westerstraat 131 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
