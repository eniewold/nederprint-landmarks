// Dijksgracht 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170822",
  origin: [122663.85,487753.34],
  groundHeight: 45.242,
  groundSamplePoints: [[-4.497,-0.496],[-4.709,1.333],[-4.284,-2.326],[-5.539,-0.618]],
  groundNapM: 2.252,
  parts: [
  {
    vertices: [
      [3.556,-3.332,-0.55],
      [-2.729,-3.991,-0.55],
      [-3.579,3.329,-0.55],
      [2.74,4.033,-0.55],
      [3.147,0.364,-0.55],
      [-3.156,-0.317,-0.55],
      [-3.156,-0.317,9.491],
      [-2.729,-3.991,4.243],
      [-3.579,3.329,4.265],
      [2.74,4.033,4.263],
      [3.147,0.364,9.518],
      [3.556,-3.332,4.242],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,9],
      [9,3,2],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [7,10,6],
      [10,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.73,-4.0],[3.555,-3.341]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.2,0.654],[3.2,4.3,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 4.94,
    sill: false,
    ledge: 2.72,
  },
  {
    line: [[-3.581,3.319],[-2.73,-4.0]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.21,0.565],[3.24,4.34,0.565]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.739,4.023],[-3.581,3.319]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.22,0.657],[3.25,4.35,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "dijksgracht-3-amsterdam",
  name: "Dijksgracht 3 (Amsterdam)",
  description: "Dijksgracht 3 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_00426/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003260?volgnummer=3","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
