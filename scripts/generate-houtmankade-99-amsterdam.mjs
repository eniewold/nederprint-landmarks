// Houtmankade 99 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172630",
  origin: [120759.78,488890.54],
  groundHeight: 44.152,
  groundSamplePoints: [[-6.84,2.875],[-7.383,1.584],[-6.297,4.165],[-7.808,3.282]],
  groundNapM: 1.162,
  parts: [
  {
    vertices: [
      [4.511,-4.937,-0.55],
      [-6.682,-0.227,-0.55],
      [-4.51,4.935,-0.55],
      [6.678,0.228,-0.55],
      [5.599,0.681,-0.55],
      [3.473,-4.5,-0.55],
      [5.599,0.681,16.661],
      [-4.51,4.935,16.615],
      [6.678,0.228,14.463],
      [-6.682,-0.227,16.64],
      [3.473,-4.5,16.686],
      [4.511,-4.937,14.57],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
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
    line: [[-4.51,4.932],[-6.682,-0.23]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.15,0.72],[4.34,6.48,0.65],[7.49,9.64,0.65],[10.65,12.79,0.65],[13.8,15.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.58,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-99-amsterdam",
  name: "Houtmankade 99",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003803/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
