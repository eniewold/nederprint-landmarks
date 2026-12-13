// Kattenburgerstraat 34–116 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170404",
  origin: [123042.68,487229.24],
  groundHeight: 44.293,
  groundSamplePoints: [[-4.112,4.053],[-0.442,7.771],[-7.782,0.336],[-4.859,4.791]],
  groundNapM: 1.303,
  parts: [
  {
    vertices: [
      [10.484,4.343,-0.55],
      [-4.198,-10.53,-0.55],
      [-10.49,-4.319,-0.55],
      [4.19,10.55,-0.55],
      [-4.198,-10.53,13.685],
      [10.484,4.343,13.693],
      [4.19,10.55,13.724],
      [-10.49,-4.319,13.716],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.189,10.54],[-10.491,-4.33]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.24,0.671],[4.43,6.62,0.65],[7.63,9.83,0.65],[10.84,13.04,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.68,
    sill: false,
    ledge: 3.76,
  },
  {
    line: [[-10.491,-4.33],[-4.199,-10.541]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.23,0.646],[4.42,6.61,0.646],[7.62,9.81,0.646],[10.82,13.01,0.646]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.199,-10.541],[10.483,4.333]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.23,0.671],[4.42,6.61,0.65],[7.62,9.81,0.65],[10.82,13.01,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[10.483,4.333],[4.189,10.54]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.23,0.646],[4.42,6.61,0.646],[7.62,9.82,0.646],[10.83,13.02,0.646]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kattenburgerstraat-34116-amsterdam",
  name: "Kattenburgerstraat 34–116 (Amsterdam)",
  description: "Kattenburgerstraat 34–116 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_00208/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005644?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
