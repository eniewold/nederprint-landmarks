// Stettineiland 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252870",
  origin: [120337.35,489606.97],
  groundHeight: 44.1533,
  groundSamplePoints: [[-4.3106,7.0162],[-5.2291,6.2502],[-6.1476,5.4842]],
  groundNapM: 1.1633,
  sourceNote: "Het peil volgt de mediaan van drie PDOK-wegmonsters in dezelfde straat achter de huizenrij, circa 2,4 m uit de achtergevel. Zo blijven de absolute 3DBAG-nokhoogten behouden zonder invloed van het water of de oplopende zijstraat. De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [5.52,-2.872,-0.55],
      [1.843,-5.947,-0.55],
      [-5.53,2.878,-0.55],
      [-1.856,5.943,-0.55],
      [-0.195,3.959,-0.55],
      [-4.245,1.341,-0.55],
      [2.909,0.249,-0.55],
      [-0.773,-2.815,-0.55],
      [-0.195,3.959,9.0897],
      [-0.195,3.959,6.6517],
      [-4.245,1.341,6.4667],
      [-4.245,1.341,8.5557],
      [-1.856,5.943,6.7087],
      [-5.53,2.878,6.5107],
      [1.843,-5.947,9.6427],
      [5.52,-2.872,9.6737],
      [-0.773,-2.815,13.3667],
      [2.909,0.249,13.3867],
    ],
    faces: [
      [6,0,1],
      [5,2,3],
      [7,4,6],
      [6,1,7],
      [4,5,3],
      [5,4,7],
      [10,11,9],
      [8,9,11],
      [3,12,9],
      [9,4,3],
      [10,2,5],
      [2,10,13],
      [2,13,3],
      [12,3,13],
      [14,1,0],
      [0,15,14],
      [14,7,1],
      [7,14,16],
      [10,5,7],
      [10,16,11],
      [16,10,7],
      [9,8,17],
      [6,4,9],
      [9,17,6],
      [6,17,15],
      [15,0,6],
      [10,9,12],
      [12,13,10],
      [11,16,8],
      [17,8,16],
      [16,14,17],
      [15,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.844,-5.951],[5.521,-2.875]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.15,0.72],[4.34,6.39,0.65],[7.4,9.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.09,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-8-amsterdam",
  name: "Stettineiland 8",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_54_42_00110/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
