// Pand bij Nieuwe Vaart (170523) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170523",
  origin: [123740.1,486661.39],
  groundHeight: 43.786,
  groundSamplePoints: [[11.356,5.37],[-11.464,5.132]],
  groundNapM: 0.796,
  parts: [
  {
    vertices: [
      [-10.169,10.408,-0.55],
      [9.953,10.619,-0.55],
      [10.17,-10.391,-0.55],
      [-9.95,-10.602,-0.55],
      [-9.778,-10.6,-0.55],
      [-9.807,10.412,-0.55],
      [-9.807,10.412,7.885],
      [-9.807,10.412,4.653],
      [-10.169,10.408,7.885],
      [9.953,10.619,4.645],
      [-9.778,-10.6,4.978],
      [-9.778,-10.6,4.708],
      [10.17,-10.391,4.701],
      [-9.95,-10.602,4.978],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [7,6,11],
      [10,11,6],
      [1,9,2],
      [12,2,9],
      [13,0,3],
      [0,13,8],
      [11,3,4],
      [11,10,13],
      [3,11,13],
      [12,4,2],
      [4,12,11],
      [6,8,10],
      [13,10,8],
      [9,7,12],
      [11,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.952,10.609],[-10.169,10.399]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.97,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.61,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-170523-amsterdam",
  name: "Pand bij Nieuwe Vaart (170523)",
  description: "De gevel aan de waterzijde is circa 20,12 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000160/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
