// Falckstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177797",
  origin: [121640.02,485931.75],
  groundHeight: 43.788,
  groundSamplePoints: [[-1.77,6.236],[-0.129,6.708],[-3.412,5.765],[-2.06,7.246]],
  groundNapM: 0.798,
  parts: [
  {
    vertices: [
      [-4.68,3.998,-0.55],
      [1.853,5.988,-0.55],
      [4.651,-4.044,-0.55],
      [-1.843,-5.971,-0.55],
      [-3.146,-1.393,-0.55],
      [3.337,0.666,-0.55],
      [-4.68,3.998,10.746],
      [-3.146,-1.393,15.23],
      [4.651,-4.044,11.175],
      [3.337,0.666,15.173],
      [1.853,5.988,10.752],
      [-1.843,-5.971,11.34],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,1],
      [10,1,6],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [8,3,2],
      [3,8,11],
      [6,7,9],
      [9,10,6],
      [9,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.885,5.882],[-4.68,3.996]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.07,0.526],[5.15,7.38,0.526],[8.28,10.51,0.526]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.15,
    sill: true,
    ledge: 4.59,
  },
  {
    line: [[-1.844,-5.972],[4.65,-4.046]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.22,0.522],[5.3,7.68,0.522],[8.58,10.96,0.522]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "falckstraat-12-amsterdam",
  name: "Falckstraat 12 (Amsterdam)",
  description: "Falckstraat 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00230/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002863?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
