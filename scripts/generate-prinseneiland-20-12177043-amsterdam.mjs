// Prinseneiland 20 · pand 177043 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177043",
  origin: [120901.18,488729.31],
  groundHeight: 43.741,
  groundSamplePoints: [[-4.631,-3.736],[-3.988,4.365]],
  groundNapM: 0.751,
  parts: [
  {
    vertices: [
      [-8.403,3.367,-0.55],
      [8.833,2.063,-0.55],
      [8.394,-3.366,-0.55],
      [-8.835,-2.06,-0.55],
      [8.833,2.063,4.601],
      [-8.403,3.367,4.581],
      [8.394,-3.366,4.839],
      [-8.835,-2.06,4.819],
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
    line: [[-8.404,3.364],[-8.836,-2.063]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.95,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 4.59,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-20-12177043-amsterdam",
  name: "Prinseneiland 20 · pand 177043",
  description: "De gevel aan de waterzijde is circa 5,44 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000237/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
