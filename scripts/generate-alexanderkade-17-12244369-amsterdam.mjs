// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244369",
  origin: [123283.57,486323.74],
  groundHeight: 44.039,
  groundSamplePoints: [[2.791,-2.802],[3.287,-2.308],[2.294,-3.295],[3.531,-3.546]],
  groundNapM: 1.049,
  parts: [
  {
    vertices: [
      [2.828,-0.857,-0.55],
      [0.842,-2.832,-0.55],
      [-2.825,0.854,-0.55],
      [-0.84,2.828,-0.55],
      [0.842,-2.832,2.623],
      [2.828,-0.857,2.615],
      [-0.84,2.828,2.751],
      [-2.825,0.854,2.76],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.846,-2.832],[2.831,-0.857]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.831,-0.857],[-0.837,2.829]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.96,0.565]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.822,0.854],[0.846,-2.832]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.97,0.565]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244369-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00580/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
