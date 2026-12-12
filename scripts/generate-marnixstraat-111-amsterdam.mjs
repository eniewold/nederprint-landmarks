// Marnixstraat 111 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169697",
  origin: [120544.16,488272.24],
  groundHeight: 43.036,
  groundSamplePoints: [[7.341,-2.881],[6.79,-4.276],[7.891,-1.486],[8.317,-3.266]],
  groundNapM: 0.046,
  parts: [
  {
    vertices: [
      [-4.98,5.174,-0.55],
      [7.185,0.405,-0.55],
      [4.984,-5.175,-0.55],
      [-7.17,-0.414,-0.55],
      [3.627,-4.644,-0.55],
      [5.854,0.927,-0.55],
      [5.854,0.927,16.671],
      [-4.98,5.174,16.623],
      [7.185,0.405,14.622],
      [-7.17,-0.414,16.7],
      [3.627,-4.644,16.748],
      [4.984,-5.175,14.66],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.984,-5.176],[7.186,0.405]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.54,3.34,0.72],[4.12,6.03,0.58],[6.93,8.83,0.58],[9.73,11.63,0.58],[12.53,14.43,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.35,
    sill: true,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-111-amsterdam",
  name: "Marnixstraat 111",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000116/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
