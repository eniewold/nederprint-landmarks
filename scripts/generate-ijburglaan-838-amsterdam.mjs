// IJburglaan 838 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140235",
  origin: [128259.9,485325.17],
  groundHeight: 45.379,
  groundSamplePoints: [[-4.596,-5.264],[-3.586,-6.146],[-5.607,-4.382],[-5.287,-6.055]],
  groundNapM: 2.389,
  parts: [
  {
    vertices: [
      [-1.687,-6.015,-0.55],
      [-5.73,-2.487,-0.55],
      [1.684,6.013,-0.55],
      [5.72,2.475,-0.55],
      [-5.73,-2.487,9.382],
      [-1.687,-6.015,9.395],
      [5.72,2.475,9.418],
      [1.684,6.013,9.404],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.731,-2.483],[-1.687,-6.011]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.72],[4.09,5.89,0.65],[6.9,8.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.35,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-838-amsterdam",
  name: "IJburglaan 838",
  description: "De gevel aan de waterzijde is circa 5,37 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000484/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
