// De Ruijterkade 140 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170695",
  origin: [122357.29,487835.56],
  groundHeight: 45.256,
  groundSamplePoints: [[-3.043,-12.994],[-5.499,-12.438],[-0.586,-13.55],[-3.275,-14.018]],
  groundNapM: 2.266,
  parts: [
  {
    vertices: [
      [2.167,-12.795,-0.55],
      [-7.657,-10.57,-0.55],
      [-2.165,12.784,-0.55],
      [7.658,10.585,-0.55],
      [-4.688,2.058,-0.55],
      [5.433,1.108,-0.55],
      [-4.688,2.058,12.254],
      [-4.688,2.058,5.528],
      [5.433,1.108,5.511],
      [5.433,1.108,12.25],
      [-2.165,12.784,11.933],
      [-7.657,-10.57,5.5],
      [2.167,-12.795,5.48],
      [7.658,10.585,11.967],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [2,5,4],
      [9,7,8],
      [7,9,6],
      [7,2,4],
      [7,6,10],
      [2,7,10],
      [12,1,0],
      [1,12,11],
      [11,4,1],
      [4,11,7],
      [2,10,3],
      [13,3,10],
      [5,8,12],
      [12,0,5],
      [3,13,8],
      [8,5,3],
      [9,8,13],
      [7,11,12],
      [12,8,7],
      [10,6,9],
      [9,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.659,10.59],[-2.165,12.79]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.8,0.591],[3.99,5.74,0.591],[6.75,8.51,0.591],[9.52,11.27,0.591]],
    depth: 0.41,
    arch: 0,
    crown: 11.91,
    sill: false,
    ledge: 3.32,
  },
  {
    line: [[-7.657,-10.565],[2.168,-12.79]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.45,0.591],[3.64,4.8,0.591]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-ruijterkade-140-amsterdam",
  name: "De Ruijterkade 140 (Amsterdam)",
  description: "De Ruijterkade 140 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_09-52-43_01976/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000006091?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
