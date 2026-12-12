// Zeeburgerpad 53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012094001",
  origin: [124456.87,486672.62],
  groundHeight: 44.811,
  groundSamplePoints: [[15.965,6.327],[17.015,6.337]],
  groundNapM: 1.821,
  parts: [
  {
    vertices: [
      [-8.17,7.698,-0.55],
      [14.599,7.929,-0.55],
      [14.662,1.506,-0.55],
      [-0.646,1.36,-0.55],
      [-0.48,-13.332,-0.55],
      [-7.931,-13.611,-0.55],
      [-0.48,-13.332,6.393],
      [-0.646,1.36,6.413],
      [-7.931,-13.611,6.412],
      [14.599,7.929,6.38],
      [-8.17,7.698,6.441],
      [14.662,1.506,6.372],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,6],
      [6,4,3],
      [6,5,4],
      [5,6,8],
      [0,10,9],
      [9,1,0],
      [1,9,11],
      [11,2,1],
      [11,3,2],
      [3,11,7],
      [8,0,5],
      [0,8,10],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[14.599,7.919],[-8.17,7.689]],
    margin: 0.24,
    bays: 8,
    entrance: 4,
    storeys: [[0.53,2.9,0.72],[4.09,5.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.35,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-53-amsterdam",
  name: "Zeeburgerpad 53",
  description: "De gevel aan de waterzijde is circa 22,77 m breed met een uitstekende daklijst. Het model heeft 8 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000232/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
