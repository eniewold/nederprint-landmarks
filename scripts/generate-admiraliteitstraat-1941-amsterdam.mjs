// Admiraliteitstraat 19–41 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170534",
  origin: [123463.94,486848.25],
  groundHeight: 44.575,
  groundSamplePoints: [[-6.488,-5.62],[-2.614,-9.524],[-10.362,-1.716],[-7.234,-6.36]],
  groundNapM: 1.585,
  parts: [
  {
    vertices: [
      [2.214,-12.478,-0.55],
      [-13.282,3.138,-0.55],
      [-4.411,11.944,-0.55],
      [2.281,5.206,-0.55],
      [4.479,7.388,-0.55],
      [13.286,-1.478,-0.55],
      [2.281,5.206,12.399],
      [-4.411,11.944,12.394],
      [4.479,7.388,12.391],
      [-13.282,3.138,12.424],
      [2.214,-12.478,12.435],
      [13.286,-1.478,12.397],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [9,1,0],
      [0,10,9],
      [1,9,7],
      [7,2,1],
      [11,0,5],
      [0,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-13.278,3.139],[2.218,-12.477]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.91,0.688],[4.1,5.98,0.65],[6.99,8.86,0.65],[9.87,11.75,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.39,
    sill: false,
    ledge: 3.43,
  },
  {
    line: [[2.218,-12.477],[13.289,-1.477]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.91,0.681],[4.1,5.97,0.65],[6.98,8.85,0.65],[9.86,11.72,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.284,5.207],[-4.407,11.946]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.91,0.673],[4.1,5.96,0.65],[6.97,8.84,0.65],[9.85,11.72,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.482,7.39],[2.284,5.207]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.91,0.72],[4.1,5.96,0.65],[6.97,8.84,0.65],[9.85,11.71,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiraliteitstraat-1941-amsterdam",
  name: "Admiraliteitstraat 19–41 (Amsterdam)",
  description: "Admiraliteitstraat 19–41 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01346/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001546?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
