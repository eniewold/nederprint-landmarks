// Kerkstraat 345–347 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178664",
  origin: [121621.68,486206.15],
  groundHeight: 44.185,
  groundSamplePoints: [[-2.321,8.248],[0.829,9.168],[-5.471,7.329],[-2.615,9.256]],
  groundNapM: 1.195,
  parts: [
  {
    vertices: [
      [-4.198,-8.811,-0.55],
      [-8.243,5.114,-0.55],
      [4.358,8.792,-0.55],
      [8.102,-5.221,-0.55],
      [7.875,-4.371,-0.55],
      [-4.375,-8.201,-0.55],
      [7.875,-4.371,15.021],
      [7.875,-4.371,12.364],
      [4.358,8.792,15.169],
      [8.102,-5.221,12.471],
      [-8.243,5.114,15.139],
      [-4.375,-8.201,12.577],
      [-4.375,-8.201,14.99],
      [-4.198,-8.811,12.654],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,8,7],
      [7,4,2],
      [6,7,8],
      [4,7,3],
      [9,3,7],
      [11,1,5],
      [11,12,10],
      [1,11,10],
      [6,11,7],
      [11,6,12],
      [9,0,3],
      [0,9,13],
      [1,10,2],
      [8,2,10],
      [11,5,0],
      [0,13,11],
      [12,6,10],
      [8,10,6],
      [9,7,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.198,-8.811],[8.102,-5.222]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.93,0.685],[4.12,6.0,0.65],[7.01,8.9,0.65],[9.91,11.79,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.43,
    sill: false,
    ledge: 3.45,
  },
  {
    line: [[4.357,8.791],[-8.243,5.114]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.86,0.693],[4.05,5.89,0.65],[6.9,8.75,0.65],[9.76,11.61,0.65],[12.62,14.46,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-345347-amsterdam",
  name: "Kerkstraat 345–347 (Amsterdam)",
  description: "Kerkstraat 345–347 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02281/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
