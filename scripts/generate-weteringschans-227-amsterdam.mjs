// Weteringschans 227 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168041",
  origin: [121453.45,485855.33],
  groundHeight: 43.665,
  groundSamplePoints: [[-0.775,8.834],[-0.178,8.775],[-1.372,8.893],[-0.672,9.879]],
  groundNapM: 0.675,
  parts: [
  {
    vertices: [
      [-3.511,-6.588,-0.55],
      [-2.103,7.611,-0.55],
      [0.287,7.374,-0.55],
      [0.205,6.547,-0.55],
      [3.563,6.214,-0.55],
      [2.237,-7.137,-0.55],
      [0.205,6.547,17.814],
      [0.287,7.374,17.8],
      [3.563,6.214,17.747],
      [-2.103,7.611,17.848],
      [-3.511,-6.588,18.083],
      [2.237,-7.137,17.968],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [9,1,0],
      [0,10,9],
      [1,9,7],
      [7,2,1],
      [11,0,5],
      [0,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.522,6.216],[-2.145,6.778]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.93,0.72],[5.01,7.35,0.58],[8.25,10.6,0.58],[11.5,13.85,0.58],[14.75,17.1,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.74,
    sill: true,
    ledge: 4.45,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-227-amsterdam",
  name: "Weteringschans 227",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_001237/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
