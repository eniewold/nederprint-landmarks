// Willem Parelstraat 372–394 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252836",
  origin: [123703.95,487073.38],
  groundHeight: 43.622,
  groundSamplePoints: [[8.724,2.796],[-2.835,-8.71]],
  groundNapM: 0.632,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.064,10.718,-0.55],
      [10.711,-1.113,-0.55],
      [1.065,-10.721,-0.55],
      [-10.701,1.134,-0.55],
      [-5.598,6.209,-0.55],
      [6.15,-5.657,-0.55],
      [6.15,-5.657,18.098],
      [10.711,-1.113,16.703],
      [-5.598,6.209,18.074],
      [-10.701,1.134,16.744],
      [1.065,-10.721,16.772],
      [-1.064,10.718,16.689],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [3,9,4],
      [8,4,9],
      [9,3,2],
      [2,10,9],
      [10,2,5],
      [5,6,10],
      [0,11,1],
      [7,1,11],
      [4,8,11],
      [11,0,4],
      [8,9,6],
      [10,6,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.065,-10.723],[10.711,-1.114]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.22,0.72],[4.41,6.63,0.65],[7.64,9.85,0.65],[10.86,13.08,0.65],[14.09,16.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.94,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "willem-parelstraat-372394-amsterdam",
  name: "Willem Parelstraat 372–394",
  description: "De gevel aan de waterzijde is circa 13,62 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/19/TMX7316010203-002049/pano_0000_000645/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
