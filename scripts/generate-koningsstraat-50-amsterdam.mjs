// Koningsstraat 50 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171397",
  origin: [121964.03,487250.69],
  groundHeight: 44.743,
  groundSamplePoints: [[4.129,3.963],[3.374,4.681],[4.884,3.245],[4.853,4.724]],
  groundNapM: 1.753,
  parts: [
  {
    vertices: [
      [-4.743,-1.591,-0.55],
      [1.688,4.42,-0.55],
      [4.709,1.549,-0.55],
      [-1.265,-4.03,-0.55],
      [-2.114,-4.056,-0.55],
      [-3.218,-3.021,-0.55],
      [3.203,2.979,-0.55],
      [1.688,4.42,9.252],
      [-4.743,-1.591,9.252],
      [-3.218,-3.021,13.356],
      [3.203,2.979,13.357],
      [4.709,1.549,9.273],
      [-2.114,-4.056,10.379],
      [-1.265,-4.03,9.276],
    ],
    faces: [
      [1,5,0],
      [5,6,3],
      [6,2,3],
      [5,3,4],
      [6,5,1],
      [8,7,0],
      [1,0,7],
      [8,0,5],
      [5,9,8],
      [1,7,6],
      [10,6,7],
      [6,10,11],
      [11,2,6],
      [13,4,3],
      [4,13,12],
      [11,3,2],
      [3,11,13],
      [12,5,4],
      [5,12,9],
      [8,9,7],
      [10,7,9],
      [10,12,13],
      [13,11,10],
      [12,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.709,1.549],[1.689,4.42]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.5,0.72],[4.69,6.81,0.65],[7.82,9.94,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.3,
    sill: false,
    ledge: 3.74,
  },
  {
    line: [[-4.743,-1.591],[-2.113,-4.056]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.39,0.72],[4.58,6.88,0.65],[7.89,10.18,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "koningsstraat-50-amsterdam",
  name: "Koningsstraat 50 (Amsterdam)",
  description: "Koningsstraat 50 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01112/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004036?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
