// Houtmankade 103 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171517",
  origin: [120755.5,488880.36],
  groundHeight: 44.153,
  groundSamplePoints: [[-6.841,2.879],[-7.339,1.696],[-6.343,4.063],[-7.809,3.286]],
  groundNapM: 1.163,
  parts: [
  {
    vertices: [
      [4.61,-4.721,-0.55],
      [-6.591,-0.009,-0.55],
      [-4.599,4.726,-0.55],
      [6.596,0.015,-0.55],
      [5.713,0.386,-0.55],
      [3.764,-4.365,-0.55],
      [5.713,0.386,15.818],
      [-4.599,4.726,15.814],
      [6.596,0.015,13.668],
      [-6.591,-0.009,15.895],
      [3.764,-4.365,15.898],
      [4.61,-4.721,13.836],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.601,4.723],[-6.592,-0.011]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.52,6.5,0.58],[7.4,9.38,0.58],[10.28,12.27,0.58],[13.17,15.15,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.79,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-103-amsterdam",
  name: "Houtmankade 103",
  description: "De gevel aan de waterzijde is circa 5,14 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/22/TMX7316010203-002621/pano_0002_000013/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
