// Zeedijk 99 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170936",
  origin: [121851.04,487457.46],
  groundHeight: 44.983,
  groundSamplePoints: [[-5.793,2.673],[-6.104,1.511],[-5.481,3.836],[-6.807,2.945]],
  groundNapM: 1.993,
  parts: [
  {
    vertices: [
      [-5.111,0.002,-0.55],
      [-3.921,4.552,-0.55],
      [-3.866,4.652,-0.55],
      [5.217,-0.169,-0.55],
      [3.867,-4.581,-0.55],
      [4.484,-2.565,-0.55],
      [-4.499,2.339,-0.55],
      [5.217,-0.169,9.789],
      [-3.866,4.652,10.092],
      [4.484,-2.565,13.509],
      [-3.921,4.552,10.265],
      [-4.499,2.339,13.629],
      [-5.111,0.002,9.788],
      [3.867,-4.581,10.125],
    ],
    faces: [
      [6,5,0],
      [5,4,0],
      [6,1,2],
      [5,6,3],
      [3,6,2],
      [2,8,7],
      [7,3,2],
      [3,7,5],
      [9,5,7],
      [8,2,1],
      [1,10,8],
      [10,1,6],
      [6,11,10],
      [12,0,4],
      [4,13,12],
      [12,6,0],
      [6,12,11],
      [5,9,13],
      [13,4,5],
      [7,8,9],
      [11,9,10],
      [10,9,8],
      [13,9,11],
      [11,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.866,4.649],[-5.111,-0.001]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.92,0.522],[5.0,7.11,0.522],[8.01,10.13,0.522]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.77,
    sill: true,
    ledge: 4.44,
    top: {"center":2.41,"width":3.73,"peak":14.0,"eave":10.62,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-99-amsterdam",
  name: "Zeedijk 99 (Amsterdam)",
  description: "Zeedijk 99 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02857/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
