// Jan Vrijmanstraat 53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158446",
  origin: [128735.73,484802.38],
  groundHeight: 44.95,
  groundSamplePoints: [[4.521,5.15],[5.532,4.262],[3.511,6.038],[5.214,5.939]],
  groundNapM: 1.96,
  parts: [
  {
    vertices: [
      [1.609,5.913,-0.55],
      [5.652,2.361,-0.55],
      [-1.603,-5.899,-0.55],
      [-5.649,-2.356,-0.55],
      [5.652,2.361,8.967],
      [1.609,5.913,8.958],
      [-1.603,-5.899,9.173],
      [-5.649,-2.356,9.165],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.652,2.36],[1.609,5.911]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.62,0.65],[6.63,8.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.93,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-53-amsterdam",
  name: "Jan Vrijmanstraat 53",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000150/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
