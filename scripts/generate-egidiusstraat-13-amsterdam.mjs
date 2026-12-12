// Egidiusstraat 1–3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012080828",
  origin: [118604.36,487805.62],
  groundHeight: 43.625,
  groundSamplePoints: [[2.548,-7.905],[5.45,-6.97],[-0.355,-8.84],[2.87,-8.904]],
  groundNapM: 0.635,
  courts: 0,
  parts: [
  {
    vertices: [
      [-7.928,4.744,-0.55],
      [3.678,8.481,-0.55],
      [7.879,-4.57,-0.55],
      [7.824,-4.588,-0.55],
      [7.885,-4.775,-0.55],
      [-3.671,-8.498,-0.55],
      [3.678,8.481,14.534],
      [-7.928,4.744,14.704],
      [-3.671,-8.498,14.669],
      [7.879,-4.57,14.5],
      [7.824,-4.588,14.501],
      [7.885,-4.775,14.5],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [1,6,9],
      [9,2,1],
      [9,3,2],
      [3,9,10],
      [3,10,11],
      [11,4,3],
      [11,5,4],
      [5,11,8],
      [6,7,10],
      [10,9,6],
      [8,11,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.671,-8.49],[7.939,-4.75]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.63,7.03,0.65],[8.04,10.44,0.65],[11.45,13.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.49,
    sill: false,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "egidiusstraat-13-amsterdam",
  name: "Egidiusstraat 1–3",
  description: "De gevel aan de waterzijde is circa 12,2 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001953/pano_0000_000275/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
