// Pand bij Burgemeester Van Tienhovengracht (224944) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012224944",
  origin: [116659.27,488091.25],
  groundHeight: 43.366,
  groundSamplePoints: [[-1.211,-4.656],[0.07,-4.99],[-2.492,-4.322],[-1.476,-5.672]],
  groundNapM: 0.376,
  parts: [
  {
    vertices: [
      [3.417,2.702,-0.55],
      [1.694,-4.018,-0.55],
      [-3.43,-2.683,-0.55],
      [-3.358,-2.457,-0.55],
      [-2.865,-0.607,-0.55],
      [-2.237,1.915,-0.55],
      [-1.694,3.992,-0.55],
      [-2.237,1.915,4.092],
      [-2.865,-0.607,4.081],
      [1.694,-4.018,4.052],
      [3.417,2.702,4.081],
      [-1.694,3.992,4.101],
      [-3.358,-2.457,4.073],
      [-3.43,-2.683,4.072],
    ],
    faces: [
      [3,1,2],
      [0,5,6],
      [4,1,3],
      [5,0,4],
      [1,4,0],
      [8,5,4],
      [5,8,7],
      [0,10,9],
      [9,1,0],
      [6,11,10],
      [10,0,6],
      [12,4,3],
      [4,12,8],
      [7,6,5],
      [6,7,11],
      [13,3,2],
      [3,13,12],
      [9,2,1],
      [2,9,13],
      [11,7,10],
      [9,10,8],
      [12,13,9],
      [7,8,10],
      [8,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.432,-2.682],[1.692,-4.018]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.38,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.02,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-burgemeester-van-tienhovengracht-224944-amsterdam",
  name: "Pand bij Burgemeester Van Tienhovengracht (224944)",
  description: "De gevel aan de waterzijde is circa 5,3 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-02_12-00-03_01203/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
