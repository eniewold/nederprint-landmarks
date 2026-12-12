// Goudreinetstraat 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065373",
  origin: [121885.52,491511.23],
  groundHeight: 44.246,
  groundSamplePoints: [[4.819,-1.331],[5.151,-0.126],[4.488,-2.536],[5.832,-1.609]],
  groundNapM: 1.256,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.861,3.39,-0.55],
      [4.182,1.453,-0.55],
      [2.854,-3.367,-0.55],
      [-4.189,-1.43,-0.55],
      [4.182,1.453,7.227],
      [-2.861,3.39,7.189],
      [2.854,-3.367,7.214],
      [-4.189,-1.43,7.176],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[2.854,-3.382],[4.182,1.438]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.72],[4.5,6.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.18,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-15-amsterdam",
  name: "Goudreinetstraat 15",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000283/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
