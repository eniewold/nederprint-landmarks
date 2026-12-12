// Oudezijds Voorburgwal 334 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179475",
  origin: [121407.95,486946.61],
  groundHeight: 44.514,
  groundSamplePoints: [[6.456,-0.387],[6.347,-1.107],[6.565,0.332],[7.494,-0.544]],
  groundNapM: 1.524,
  parts: [
  {
    vertices: [
      [-4.317,2.7,-0.55],
      [5.336,1.243,-0.55],
      [4.9,-1.634,-0.55],
      [4.722,-1.606,-0.55],
      [4.04,-2.175,-0.55],
      [4.025,-2.356,-0.55],
      [-4.981,-1.741,-0.55],
      [0.032,2.044,-0.55],
      [-4.468,1.695,-0.55],
      [0.032,2.044,16.18],
      [0.032,2.044,13.359],
      [-4.468,1.695,15.708],
      [-4.468,1.695,16.173],
      [-4.981,-1.741,16.192],
      [4.025,-2.356,16.214],
      [4.04,-2.175,16.213],
      [4.722,-1.606,16.211],
      [5.336,1.243,16.195],
      [4.9,-1.634,16.211],
      [-4.317,2.7,12.568],
    ],
    faces: [
      [4,1,3],
      [1,2,3],
      [7,5,6],
      [7,8,0],
      [1,4,7],
      [5,7,4],
      [7,6,8],
      [11,12,9],
      [9,10,11],
      [11,8,6],
      [11,13,12],
      [13,11,6],
      [4,15,5],
      [14,5,15],
      [16,4,3],
      [4,16,15],
      [10,9,17],
      [1,7,10],
      [10,17,1],
      [13,6,5],
      [5,14,13],
      [16,3,2],
      [2,18,16],
      [1,17,2],
      [18,2,17],
      [19,0,8],
      [8,11,19],
      [0,19,7],
      [10,7,19],
      [13,14,9],
      [9,12,13],
      [18,17,16],
      [15,9,14],
      [16,17,15],
      [9,15,17],
      [19,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.977,-1.73],[4.029,-2.345]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.53,0.72],[4.61,6.66,0.58],[7.56,9.61,0.58],[10.51,12.56,0.58],[13.46,15.51,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.15,
    sill: true,
    ledge: 4.05,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-334-amsterdam",
  name: "Oudezijds Voorburgwal 334",
  description: "De gevel aan de waterzijde is circa 9,03 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01344/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
