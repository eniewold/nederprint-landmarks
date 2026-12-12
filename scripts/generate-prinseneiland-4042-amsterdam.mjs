// Prinseneiland 40–42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176817",
  origin: [121005.02,488684.78],
  groundHeight: 44.277,
  groundSamplePoints: [[8.31,-0.642],[8.128,-3.022],[8.492,1.738],[9.357,-0.723]],
  groundNapM: 1.287,
  parts: [
  {
    vertices: [
      [7.329,4.224,-0.55],
      [6.599,-5.297,-0.55],
      [-7.332,-4.229,-0.55],
      [-6.6,5.291,-0.55],
      [6.599,-5.297,6.784],
      [7.329,4.224,6.803],
      [-6.6,5.291,7.003],
      [-7.332,-4.229,6.984],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.599,-5.299],[7.329,4.221]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.57,0.72],[4.65,6.11,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 6.75,
    sill: true,
    ledge: 4.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-4042-amsterdam",
  name: "Prinseneiland 40–42",
  description: "De gevel aan de waterzijde is circa 9,55 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000205/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
