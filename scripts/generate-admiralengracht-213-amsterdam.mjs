// Admiralengracht 213 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132530",
  origin: [118834.62,487100.15],
  groundHeight: 43.866,
  groundSamplePoints: [[7.943,0.433],[7.77,1.392],[8.116,-0.525],[8.976,0.62]],
  groundNapM: 0.876,
  parts: [
  {
    vertices: [
      [6.268,2.102,-0.55],
      [6.962,-1.732,-0.55],
      [-2.017,-3.342,-0.55],
      [-1.999,-3.44,-0.55],
      [-5.504,-4.069,-0.55],
      [-6.579,1.935,-0.55],
      [4.813,3.98,-0.55],
      [5.186,1.907,-0.55],
      [5.108,2.34,-0.55],
      [5.169,-2.053,-0.55],
      [5.108,2.34,13.095],
      [4.813,3.98,13.072],
      [-1.999,-3.44,13.055],
      [-2.017,-3.342,13.053],
      [-5.504,-4.069,13.01],
      [5.169,-2.053,13.145],
      [6.962,-1.732,14.368],
      [5.108,2.34,13.586],
      [4.781,0.03,13.116],
      [-6.579,1.935,12.926],
      [6.268,2.102,14.329],
      [5.186,1.907,13.591],
    ],
    faces: [
      [7,0,1],
      [2,3,4],
      [2,5,6],
      [7,1,9],
      [5,2,4],
      [2,7,9],
      [8,2,6],
      [7,2,8],
      [6,11,8],
      [10,8,11],
      [2,13,3],
      [12,3,13],
      [14,4,3],
      [3,12,14],
      [15,9,1],
      [1,16,15],
      [17,10,18],
      [5,19,6],
      [11,6,19],
      [19,5,4],
      [4,14,19],
      [0,20,1],
      [16,1,20],
      [7,21,0],
      [20,0,21],
      [13,2,9],
      [9,15,13],
      [10,17,21],
      [7,8,10],
      [10,21,7],
      [14,12,13],
      [11,19,13],
      [18,10,13],
      [13,15,18],
      [14,13,19],
      [11,13,10],
      [16,20,18],
      [18,15,16],
      [21,17,18],
      [21,18,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.961,-1.724],[4.812,3.987]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.08,0.72],[4.27,6.31,0.65],[7.32,9.36,0.65],[10.37,12.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.05,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-213-amsterdam",
  name: "Admiralengracht 213",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00160/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
