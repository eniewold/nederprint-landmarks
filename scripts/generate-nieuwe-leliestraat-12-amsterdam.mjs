// Nieuwe Leliestraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174983",
  origin: [120699.63,487688.86],
  groundHeight: 43.795,
  groundSamplePoints: [[3.337,-9.453],[1.979,-9.908],[4.696,-8.997],[3.671,-10.448]],
  groundNapM: 0.805,
  parts: [
  {
    vertices: [
      [0.192,-9.078,-0.55],
      [-5.626,7.366,-0.55],
      [-2.244,8.546,-0.55],
      [-2.127,8.215,-0.55],
      [-0.097,8.92,-0.55],
      [5.626,-7.254,-0.55],
      [-3.634,1.736,-0.55],
      [1.689,3.872,-0.55],
      [-2.127,8.215,2.01],
      [-2.244,8.546,2.008],
      [-0.097,8.92,2.01],
      [-5.626,7.366,2.008],
      [-3.634,1.736,2.051],
      [1.689,3.872,2.05],
      [1.689,3.872,11.274],
      [-3.634,1.736,11.251],
      [0.192,-9.078,11.539],
      [5.626,-7.254,11.571],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [6,5,0],
      [1,3,6],
      [5,6,7],
      [7,6,3],
      [2,9,3],
      [8,3,9],
      [8,10,3],
      [4,3,10],
      [11,1,6],
      [6,12,11],
      [1,11,9],
      [9,2,1],
      [4,10,7],
      [13,7,10],
      [12,15,13],
      [14,13,15],
      [16,0,5],
      [5,17,16],
      [12,6,0],
      [12,16,15],
      [16,12,0],
      [13,14,17],
      [5,7,13],
      [13,17,5],
      [9,11,8],
      [13,10,8],
      [12,8,11],
      [12,13,8],
      [15,16,17],
      [17,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.191,-9.084],[5.625,-7.262]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.612],[3.88,5.53,0.612],[6.54,8.2,0.612],[9.21,10.86,0.612]],
    depth: 0.41,
    arch: 0,
    crown: 11.5,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-12-amsterdam",
  name: "Nieuwe Leliestraat 12 (Amsterdam)",
  description: "Nieuwe Leliestraat 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00037/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
