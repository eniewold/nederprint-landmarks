// Nieuwe Kerkstraat 31–33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170857",
  origin: [122118.25,486354.08],
  groundHeight: 44.666,
  groundSamplePoints: [[2.438,-8.166],[4.243,-7.617],[0.633,-8.715],[2.743,-9.17]],
  groundNapM: 1.676,
  parts: [
  {
    vertices: [
      [5.592,-5.875,-0.55],
      [-1.569,-7.97,-0.55],
      [-5.64,5.388,-0.55],
      [-3.744,5.963,-0.55],
      [-3.899,6.469,-0.55],
      [1.513,8.107,-0.55],
      [5.651,-5.774,-0.55],
      [5.569,-5.798,-0.55],
      [5.569,-5.798,13.944],
      [5.651,-5.774,13.943],
      [5.592,-5.875,13.944],
      [1.513,8.107,13.943],
      [-3.899,6.469,13.974],
      [-3.744,5.963,13.974],
      [-5.64,5.388,13.985],
      [-1.569,-7.97,13.985],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [1,7,0],
      [3,5,7],
      [1,3,7],
      [9,7,6],
      [7,9,8],
      [7,8,10],
      [10,0,7],
      [4,12,11],
      [11,5,4],
      [12,4,3],
      [3,13,12],
      [5,11,9],
      [9,6,5],
      [2,14,13],
      [13,3,2],
      [1,14,2],
      [14,1,15],
      [10,1,0],
      [1,10,15],
      [13,14,15],
      [11,12,13],
      [8,9,11],
      [15,10,8],
      [11,13,8],
      [15,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.565,-7.972],[5.655,-5.776]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.3,0.577],[4.49,6.74,0.577],[7.75,10.01,0.577],[11.02,13.27,0.577]],
    depth: 0.41,
    arch: 0,
    crown: 13.91,
    sill: false,
    ledge: 3.82,
  },
  {
    line: [[1.517,8.105],[-3.895,6.467]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.29,0.606],[4.48,6.74,0.606],[7.75,10.0,0.606],[11.01,13.27,0.606]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-3133-amsterdam",
  name: "Nieuwe Kerkstraat 31–33 (Amsterdam)",
  description: "Nieuwe Kerkstraat 31–33 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02560/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
