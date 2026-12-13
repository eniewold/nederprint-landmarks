// Achter Oosteinde 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182881",
  origin: [122014.19,485836.79],
  groundHeight: 43.722,
  groundSamplePoints: [[3.468,0.938],[2.95,2.725],[3.986,-0.85],[4.477,1.23]],
  groundNapM: 0.732,
  parts: [
  {
    vertices: [
      [-2.871,2.909,-0.55],
      [-2.912,3.07,-0.55],
      [1.136,4.126,-0.55],
      [3.206,-3.024,-0.55],
      [-1.131,-4.154,-0.55],
      [-3.153,2.828,-0.55],
      [3.206,-3.024,2.82],
      [1.136,4.126,2.984],
      [-2.871,2.909,2.986],
      [-3.153,2.828,2.986],
      [-1.131,-4.154,2.826],
      [-2.912,3.07,2.99],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [2,7,6],
      [6,3,2],
      [5,9,8],
      [8,0,5],
      [10,5,4],
      [5,10,9],
      [6,4,3],
      [4,6,10],
      [1,11,7],
      [7,2,1],
      [8,1,0],
      [1,8,11],
      [6,7,8],
      [9,10,8],
      [11,8,7],
      [6,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.207,-3.013],[1.136,4.137]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.17,0.57]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.136,4.137],[-3.17,2.901]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.3,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.131,-4.143],[3.207,-3.013]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.17,2.901],[-1.131,-4.143]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.17,0.563]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "achter-oosteinde-16-amsterdam",
  name: "Achter Oosteinde 16 (Amsterdam)",
  description: "Achter Oosteinde 16 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002635?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
