// Weteringstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167607",
  origin: [121055.14,486125.65],
  groundHeight: 43.919,
  groundSamplePoints: [[-1.108,-4.883],[-3.287,-4.405],[1.071,-5.361],[-1.333,-5.908]],
  groundNapM: 0.929,
  parts: [
  {
    vertices: [
      [5.174,2.537,-0.55],
      [3.538,-4.524,-0.55],
      [-5.177,-2.613,-0.55],
      [-3.51,4.555,-0.55],
      [-4.301,1.155,-0.55],
      [-3.97,2.579,-0.55],
      [1.039,3.498,-0.55],
      [4.405,-0.781,-0.55],
      [1.039,3.498,11.7],
      [1.039,3.498,13.783],
      [0.595,1.436,14.032],
      [-3.51,4.555,13.65],
      [-3.97,2.579,13.889],
      [4.405,-0.781,15.517],
      [5.174,2.537,11.75],
      [-4.301,1.155,15.506],
      [3.538,-4.524,11.348],
      [-5.177,-2.613,11.31],
    ],
    faces: [
      [1,2,4],
      [6,5,3],
      [7,6,0],
      [7,1,4],
      [6,4,5],
      [6,7,4],
      [9,10,8],
      [11,3,5],
      [5,12,11],
      [0,14,7],
      [13,7,14],
      [12,5,4],
      [4,15,12],
      [6,8,0],
      [14,0,8],
      [3,11,8],
      [8,6,3],
      [9,8,11],
      [7,13,16],
      [16,1,7],
      [17,4,2],
      [4,17,15],
      [17,2,1],
      [1,16,17],
      [12,10,9],
      [9,11,12],
      [10,12,15],
      [14,8,13],
      [10,15,13],
      [10,13,8],
      [15,16,13],
      [16,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.539,-4.52],[5.084,2.562]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.89,0.557],[4.08,5.92,0.557],[6.93,8.78,0.557],[9.79,11.64,0.557]],
    depth: 0.41,
    arch: 0,
    crown: 12.28,
    sill: false,
    ledge: 3.41,
    top: {"center":3.62,"width":6.17,"peak":15.28,"eave":12.13,"form":"tuit","depth":0.17},
  },
  {
    line: [[-5.176,-2.608],[3.539,-4.52]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.78,0.532],[3.97,5.71,0.532],[6.72,8.47,0.532],[9.48,11.22,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringstraat-12-amsterdam",
  name: "Weteringstraat 12 (Amsterdam)",
  description: "Weteringstraat 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00341/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004863?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
