// Spuistraat 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175114",
  origin: [121321.73,487692.89],
  groundHeight: 43.677,
  groundSamplePoints: [[-3.829,2.977],[-3.033,3.841],[-4.624,2.113],[-4.601,3.688]],
  groundNapM: 0.687,
  parts: [
  {
    vertices: [
      [4.391,-0.263,-0.55],
      [1.296,-3.858,-0.55],
      [-4.424,0.319,-0.55],
      [-1.318,3.715,-0.55],
      [-1.243,3.774,-0.55],
      [4.335,-0.328,-0.55],
      [0.437,-3.231,-0.55],
      [4.391,-0.263,10.984],
      [-1.243,3.774,11.037],
      [-1.318,3.715,11.038],
      [-4.424,0.319,11.07],
      [0.437,-3.231,7.314],
      [0.437,-3.231,11.024],
      [1.296,-3.858,6.894],
      [4.258,-0.28,10.985],
      [4.258,-0.28,6.961],
      [4.335,-0.328,6.926],
      [4.335,-0.328,10.985],
    ],
    faces: [
      [5,3,4],
      [4,0,5],
      [5,1,6],
      [3,6,2],
      [3,5,6],
      [4,8,7],
      [7,0,4],
      [9,3,2],
      [2,10,9],
      [11,2,6],
      [11,12,10],
      [2,11,10],
      [3,9,8],
      [8,4,3],
      [13,6,1],
      [6,13,11],
      [17,15,16],
      [15,17,14],
      [0,7,16],
      [16,5,0],
      [17,16,7],
      [14,11,15],
      [11,14,12],
      [5,16,13],
      [13,1,5],
      [9,10,12],
      [7,8,14],
      [14,17,7],
      [9,12,14],
      [9,14,8],
      [15,11,13],
      [13,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.245,3.79],[-4.426,0.335]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.57,0.507],[3.76,5.29,0.507],[6.3,7.82,0.507],[8.83,10.36,0.507]],
    depth: 0.41,
    arch: 0,
    crown: 11.0,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-45-amsterdam",
  name: "Spuistraat 45 (Amsterdam)",
  description: "Spuistraat 45 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00242/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
