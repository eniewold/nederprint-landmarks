// Zoutkeetsplein 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244382",
  origin: [120852.66,489061.96],
  groundHeight: 44.993,
  groundSamplePoints: [[3.486,-1.797],[-3.908,0.36]],
  groundNapM: 2.003,
  parts: [
  {
    vertices: [
      [-1.978,2.147,-0.55],
      [2.824,0.75,-0.55],
      [1.979,-2.136,-0.55],
      [-2.823,-0.737,-0.55],
      [2.824,0.75,3.474],
      [-1.978,2.147,3.518],
      [1.979,-2.136,3.502],
      [-2.823,-0.737,3.546],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.824,-0.741],[1.979,-2.139]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.47,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zoutkeetsplein-9-amsterdam",
  name: "Zoutkeetsplein 9",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000150/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
