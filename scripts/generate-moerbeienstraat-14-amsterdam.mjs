// Moerbeienstraat 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069061",
  origin: [121855.85,491404.2],
  groundHeight: 44.377,
  groundSamplePoints: [[4.819,-1.334],[4.486,-2.539],[5.151,-0.129],[5.831,-1.614]],
  groundNapM: 1.387,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.852,-3.37,-0.55],
      [-4.182,-1.429,-0.55],
      [-2.851,3.392,-0.55],
      [4.184,1.449,-0.55],
      [-4.182,-1.429,6.968],
      [2.852,-3.37,6.989],
      [4.184,1.449,6.96],
      [-2.851,3.392,6.939],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.852,-3.385],[4.183,1.435]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.93,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "moerbeienstraat-14-amsterdam",
  name: "Moerbeienstraat 14",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000316/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
