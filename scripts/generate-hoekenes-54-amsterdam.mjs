// Hoekenes 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012083714",
  origin: [115098.3,485361.38],
  groundHeight: 42.551,
  groundSamplePoints: [[-7.64,-0.907],[-8.79,-0.759],[-8.64,-1.227]],
  groundNapM: -0.439,
  parts: [
  {
    vertices: [
      [5.179,1.195,-0.55],
      [6.009,-1.394,-0.55],
      [-3.002,-4.292,-0.55],
      [-3.907,-1.649,-0.55],
      [-4.351,-1.792,-0.55],
      [-4.756,-0.516,-0.55],
      [-6.204,-0.976,-0.55],
      [-6.805,0.898,-0.55],
      [3.671,4.262,-0.55],
      [4.705,1.044,-0.55],
      [3.671,4.262,5.617],
      [-6.805,0.898,5.665],
      [-6.204,-0.976,5.645],
      [-4.756,-0.516,5.638],
      [-4.351,-1.792,5.624],
      [-3.907,-1.649,5.622],
      [-3.002,-4.292,5.593],
      [6.009,-1.394,5.552],
      [5.179,1.195,5.58],
      [4.705,1.044,5.582],
    ],
    faces: [
      [9,1,2],
      [3,4,5],
      [5,6,7],
      [3,8,9],
      [1,9,0],
      [8,5,7],
      [9,2,3],
      [8,3,5],
      [7,11,10],
      [10,8,7],
      [12,7,6],
      [7,12,11],
      [13,6,5],
      [6,13,12],
      [14,5,4],
      [5,14,13],
      [15,4,3],
      [4,15,14],
      [16,3,2],
      [3,16,15],
      [0,18,17],
      [17,1,0],
      [9,19,18],
      [18,0,9],
      [8,10,19],
      [19,9,8],
      [17,2,1],
      [2,17,16],
      [13,14,15],
      [11,12,13],
      [19,10,15],
      [17,18,19],
      [15,16,19],
      [11,13,10],
      [17,19,16],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.977,1.494],[-3.014,-4.242]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.51,0.72],[3.7,4.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.56,
    sill: false,
    ledge: 3.03,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-54-amsterdam",
  name: "Hoekenes 54",
  description: "De gevel aan de waterzijde is circa 6,06 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000306/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
