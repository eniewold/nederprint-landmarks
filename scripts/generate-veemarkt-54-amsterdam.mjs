// Veemarkt 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090804",
  origin: [124239.85,486722.81],
  groundHeight: 43.837,
  groundSamplePoints: [[0.038,-7.356],[1.912,-7.346],[-1.836,-7.366],[0.043,-8.406]],
  groundNapM: 0.847,
  parts: [
  {
    vertices: [
      [3.779,-5.977,-0.55],
      [-3.717,-6.016,-0.55],
      [-3.779,5.993,-0.55],
      [3.717,6.029,-0.55],
      [0.505,6.013,-0.55],
      [3.745,0.664,-0.55],
      [3.717,6.029,6.959],
      [0.505,6.013,4.757],
      [0.505,6.013,6.086],
      [0.691,2.128,4.799],
      [0.691,2.128,6.125],
      [-3.779,5.993,4.732],
      [-3.717,-6.016,4.862],
      [3.779,-5.977,4.904],
      [0.66,0.48,4.817],
      [0.66,0.48,6.112],
      [3.745,0.664,4.833],
      [3.745,0.664,6.951],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [5,2,4],
      [2,5,1],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [8,7,9],
      [9,10,8],
      [2,11,4],
      [7,4,11],
      [11,2,1],
      [1,12,11],
      [12,1,0],
      [0,13,12],
      [10,9,14],
      [14,15,10],
      [15,14,16],
      [16,17,15],
      [3,6,16],
      [16,5,3],
      [17,16,6],
      [5,16,0],
      [13,0,16],
      [10,15,17],
      [6,8,10],
      [10,17,6],
      [11,12,14],
      [9,7,11],
      [13,16,14],
      [14,9,11],
      [13,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.717,-6.025],[3.779,-5.987]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.19,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.83,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-54-amsterdam",
  name: "Veemarkt 54",
  description: "De gevel aan de waterzijde is circa 7,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000210/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
