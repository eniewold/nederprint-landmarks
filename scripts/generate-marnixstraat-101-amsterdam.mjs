// Marnixstraat 101 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169469",
  origin: [120555.2,488300.21],
  groundHeight: 42.949,
  groundSamplePoints: [[7.327,-2.905],[7.877,-1.51],[6.776,-4.301],[8.304,-3.291]],
  groundNapM: -0.041,
  parts: [
  {
    vertices: [
      [4.97,-5.201,-0.55],
      [-7.186,-0.373,-0.55],
      [-4.975,5.204,-0.55],
      [7.171,0.381,-0.55],
      [3.51,-4.621,-0.55],
      [5.666,0.979,-0.55],
      [5.666,0.979,16.926],
      [-4.975,5.204,16.817],
      [7.171,0.381,14.624],
      [-7.186,-0.373,16.857],
      [3.51,-4.621,16.966],
      [4.97,-5.201,14.734],
      [6.02,-1.987,16.957],
      [6.02,-1.987,14.959],
      [4.024,-3.285,16.957],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [2,7,5],
      [6,5,7],
      [5,6,8],
      [8,3,5],
      [9,1,4],
      [4,10,9],
      [3,8,0],
      [11,0,8],
      [7,2,1],
      [1,9,7],
      [11,4,0],
      [4,11,10],
      [13,6,12],
      [13,12,14],
      [9,10,14],
      [6,7,14],
      [14,12,6],
      [9,14,7],
      [8,6,13],
      [14,10,11],
      [11,8,13],
      [13,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.97,-5.201],[7.172,0.381]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,3.61,0.72],[4.13,6.03,0.58],[6.93,8.83,0.58],[9.73,11.63,0.58],[12.53,14.44,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.36,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-101-amsterdam",
  name: "Marnixstraat 101",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000113/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
