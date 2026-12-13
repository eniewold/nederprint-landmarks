// Prinsengracht 819 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249791",
  origin: [121057.59,486236.09],
  groundHeight: 43.529,
  groundSamplePoints: [[0.974,4.282],[3.01,3.834],[-1.062,4.731],[1.2,5.308]],
  groundNapM: 0.539,
  parts: [
  {
    vertices: [
      [-3.388,3.854,-0.55],
      [4.755,2.061,-0.55],
      [3.419,-3.871,-0.55],
      [-4.787,-2.064,-0.55],
      [4.755,2.061,4.542],
      [-3.388,3.854,4.526],
      [3.419,-3.871,4.579],
      [-4.787,-2.064,4.562],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.755,2.067],[-3.388,3.861]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.85,0.622]],
    depth: 0.41,
    arch: 0,
    crown: 4.49,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.786,-2.057],[3.42,-3.865]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.88,0.625]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.388,3.861],[-4.786,-2.057]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.85,0.639]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-819-amsterdam",
  name: "Prinsengracht 819 (Amsterdam)",
  description: "Prinsengracht 819 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
