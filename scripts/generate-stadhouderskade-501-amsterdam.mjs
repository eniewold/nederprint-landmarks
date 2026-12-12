// Stadhouderskade 501 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012215801",
  origin: [120634.11,486112.33],
  groundHeight: 43.524,
  groundSamplePoints: [[-4.32,0.285],[4.261,-1.268]],
  groundNapM: 0.534,
  parts: [
  {
    vertices: [
      [-2.842,2.166,-0.55],
      [3.109,1.777,-0.55],
      [2.849,-2.171,-0.55],
      [-3.102,-1.784,-0.55],
      [3.109,1.777,2.723],
      [-2.842,2.166,2.715],
      [2.849,-2.171,2.713],
      [-3.102,-1.784,2.706],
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
    line: [[3.108,1.782],[-2.843,2.171]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.04,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.849,-2.167],[3.108,1.782]],
    margin: 0.32,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.03,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-501-amsterdam",
  name: "Stadhouderskade 501",
  description: "De gevel aan de waterzijde is circa 5,96 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000687/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
