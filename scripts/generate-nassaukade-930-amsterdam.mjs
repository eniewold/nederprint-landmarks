// Nassaukade 930 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012186218",
  origin: [120343.41,486569.31],
  groundHeight: 43.396,
  groundSamplePoints: [[1.97,-2.573],[-1.98,2.555]],
  groundNapM: 0.406,
  parts: [
  {
    vertices: [
      [-2.548,0.406,-0.55],
      [0.24,2.56,-0.55],
      [2.552,-0.432,-0.55],
      [1.933,-0.889,-0.55],
      [-0.249,-2.573,-0.55],
      [2.552,-0.432,3.538],
      [0.24,2.56,3.57],
      [1.933,-0.889,3.521],
      [-2.548,0.406,3.487],
      [-0.249,-2.573,3.456],
    ],
    faces: [
      [3,1,2],
      [3,4,0],
      [1,3,0],
      [1,6,5],
      [5,2,1],
      [7,3,2],
      [2,5,7],
      [9,0,4],
      [0,9,8],
      [9,4,3],
      [3,7,9],
      [0,8,1],
      [6,1,8],
      [7,5,6],
      [8,9,7],
      [7,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.55,-0.43],[0.239,2.563]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.86,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.5,
    sill: true,
    ledge: null,
  },
  {
    line: [[0.239,2.563],[-2.55,0.41]],
    margin: 0.28,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.82,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-930-amsterdam",
  name: "Nassaukade 930",
  description: "De gevel aan de waterzijde is circa 3,78 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001968/pano_0000_000088/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
