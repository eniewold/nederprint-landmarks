// Buiten Oranjestraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177667",
  origin: [120985.8,488426.48],
  groundHeight: 45.035,
  groundSamplePoints: [[3.55,-3.223],[4.212,-2.477],[2.887,-3.968],[4.335,-3.92]],
  groundNapM: 2.045,
  parts: [
  {
    vertices: [
      [-3.899,0.908,-0.55],
      [-1.231,3.797,-0.55],
      [3.864,-0.832,-0.55],
      [3.799,-0.971,-0.55],
      [1.215,-3.813,-0.55],
      [-2.591,2.325,-0.55],
      [2.617,-2.272,-0.55],
      [1.215,-3.813,7.301],
      [2.617,-2.272,10.34],
      [-1.231,3.797,7.345],
      [-2.591,2.325,10.359],
      [3.864,-0.832,7.474],
      [-3.899,0.908,7.547],
      [3.799,-0.971,7.695],
    ],
    faces: [
      [2,5,1],
      [6,2,3],
      [5,6,4],
      [5,4,0],
      [5,2,6],
      [6,8,7],
      [7,4,6],
      [9,1,5],
      [5,10,9],
      [1,9,2],
      [11,2,9],
      [7,0,4],
      [0,7,12],
      [2,11,3],
      [13,3,11],
      [3,13,6],
      [8,6,13],
      [12,5,0],
      [5,12,10],
      [9,10,8],
      [13,11,9],
      [9,8,13],
      [10,12,7],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.216,-3.817],[3.865,-0.835]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.53,0.72],[3.72,5.14,0.65],[6.15,7.58,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.22,
    sill: false,
    ledge: 3.05,
    top: {"center":1.99,"width":2.91,"peak":10.61,"eave":8.07,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-oranjestraat-18-amsterdam",
  name: "Buiten Oranjestraat 18 (Amsterdam)",
  description: "Buiten Oranjestraat 18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02386/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003036?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
