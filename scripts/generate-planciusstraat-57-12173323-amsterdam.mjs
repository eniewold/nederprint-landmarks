// Planciusstraat 57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173323",
  origin: [120791.97,488822.75],
  groundHeight: 44.401,
  groundSamplePoints: [[-7.582,0.932],[-8.084,-0.22],[-7.08,2.085],[-8.544,1.352]],
  groundNapM: 1.411,
  parts: [
  {
    vertices: [
      [-5.338,2.701,-0.55],
      [6.459,2.061,-0.55],
      [6.323,-2.611,-0.55],
      [-7.348,-1.909,-0.55],
      [6.459,2.061,15.32],
      [-5.338,2.701,15.509],
      [6.323,-2.611,15.256],
      [-7.348,-1.909,15.475],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.34,2.699],[-7.348,-1.912]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.35,0.547],[4.43,6.34,0.547],[7.24,9.16,0.547],[10.06,11.98,0.547],[12.88,14.8,0.547]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.44,
    sill: true,
    ledge: 3.87,
  },
  {
    line: [[6.322,-2.614],[6.459,2.058]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.2,0.72],[5.28,7.78,0.58],[8.68,11.19,0.58],[12.09,14.6,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-57-12173323-amsterdam",
  name: "Planciusstraat 57 (Amsterdam)",
  description: "Planciusstraat 57 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01065/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004394?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
