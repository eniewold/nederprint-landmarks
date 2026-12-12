// Ad Windighof 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248841",
  origin: [128586.69,485543.56],
  groundHeight: 43.957,
  groundSamplePoints: [[0.75,-6.186],[-6.227,-0.035]],
  groundNapM: 0.967,
  parts: [
  {
    vertices: [
      [2.998,8.398,-0.55],
      [7.943,4.05,-0.55],
      [-3.0,-8.415,-0.55],
      [-7.949,-4.04,-0.55],
      [-3.0,-8.415,6.59],
      [7.943,4.05,6.459],
      [-7.949,-4.04,6.554],
      [2.998,8.398,6.423],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.95,-4.036],[-3.001,-8.411]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,5.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.52,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-6-amsterdam",
  name: "Ad Windighof 6",
  description: "De gevel aan de waterzijde is circa 6,61 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000585/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
