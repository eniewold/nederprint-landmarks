// Admiralengracht 217 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012144473",
  origin: [118833.04,487112.15],
  groundHeight: 44.15,
  groundSamplePoints: [[7.239,1.275],[7.496,-0.203],[6.981,2.753],[8.273,1.455]],
  groundNapM: 1.16,
  parts: [
  {
    vertices: [
      [-6.38,1.759,-0.55],
      [-6.227,2.017,-0.55],
      [-4.057,2.406,-0.55],
      [-4.038,2.3,-0.55],
      [5.395,3.991,-0.55],
      [6.423,-1.919,-0.55],
      [-5.342,-4.03,-0.55],
      [-4.038,2.3,12.857],
      [-4.057,2.406,12.859],
      [5.395,3.991,12.955],
      [-6.227,2.017,12.836],
      [-6.38,1.759,12.83],
      [-5.342,-4.03,12.72],
      [6.423,-1.919,12.843],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [3,6,0],
      [1,3,0],
      [6,3,5],
      [2,8,7],
      [7,3,2],
      [3,7,4],
      [9,4,7],
      [11,1,0],
      [1,11,10],
      [1,10,2],
      [8,2,10],
      [12,0,6],
      [0,12,11],
      [12,6,5],
      [5,13,12],
      [4,9,13],
      [13,5,4],
      [11,12,7],
      [8,10,7],
      [13,9,7],
      [11,7,10],
      [13,7,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.423,-1.912],[5.394,3.999]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,6.2,0.65],[7.21,9.19,0.65],[10.2,12.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.82,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-217-amsterdam",
  name: "Admiralengracht 217",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00162/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
