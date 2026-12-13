// Dijksgracht 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170823",
  origin: [122670.13,487754.04],
  groundHeight: 45.237,
  groundSamplePoints: [[4.476,0.515],[4.263,2.345],[4.688,-1.315],[5.518,0.636]],
  groundNapM: 2.247,
  parts: [
  {
    vertices: [
      [2.503,3.847,-0.55],
      [2.73,3.873,-0.55],
      [3.56,-3.292,-0.55],
      [-2.724,-4.032,-0.55],
      [-3.54,3.333,-0.55],
      [2.478,4.003,-0.55],
      [3.133,0.392,-0.55],
      [-3.133,-0.336,-0.55],
      [-2.724,-4.032,4.225],
      [3.56,-3.292,4.213],
      [-3.133,-0.336,9.515],
      [-3.54,3.333,4.245],
      [2.478,4.003,4.263],
      [2.503,3.847,4.488],
      [3.133,0.392,9.49],
      [2.73,3.873,4.487],
    ],
    faces: [
      [7,2,3],
      [0,4,5],
      [0,1,6],
      [2,7,6],
      [4,0,7],
      [0,6,7],
      [9,3,2],
      [3,9,8],
      [8,7,3],
      [7,8,10],
      [11,4,7],
      [7,10,11],
      [4,11,5],
      [12,5,11],
      [5,12,0],
      [13,0,12],
      [6,14,9],
      [9,2,6],
      [0,13,15],
      [15,1,0],
      [1,15,6],
      [14,6,15],
      [14,10,8],
      [8,9,14],
      [11,10,13],
      [13,12,11],
      [14,15,13],
      [14,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.559,-3.301],[2.71,4.019]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.22,0.565],[3.24,4.34,0.565]],
    depth: 0.41,
    arch: 0,
    crown: 4.98,
    sill: false,
    ledge: 2.74,
    top: {"center":3.68,"width":6.29,"peak":9.45,"eave":4.83,"form":"tuit","depth":0.17},
  },
  {
    line: [[-2.725,-4.041],[3.559,-3.301]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.18,0.655],[3.18,4.28,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.71,4.019],[-3.541,3.323]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.21,0.652],[3.24,4.34,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "dijksgracht-5-amsterdam",
  name: "Dijksgracht 5 (Amsterdam)",
  description: "Dijksgracht 5 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_00421/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003260?volgnummer=3","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
