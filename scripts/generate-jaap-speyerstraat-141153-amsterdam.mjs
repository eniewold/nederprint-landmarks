// Jaap Speyerstraat 141–153 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012137094",
  origin: [128960.28,484630.96],
  groundHeight: 44.583,
  groundSamplePoints: [[17.936,-12.295],[18.724,-12.988]],
  groundNapM: 1.593,
  parts: [
  {
    vertices: [
      [18.639,-9.449,-0.55],
      [11.77,-17.265,-0.55],
      [-18.635,9.452,-0.55],
      [-11.752,17.267,-0.55],
      [11.77,-17.265,6.995],
      [18.639,-9.449,7.087],
      [-11.752,17.267,7.088],
      [-18.635,9.452,6.996],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[18.639,-9.45],[-11.753,17.265]],
    margin: 0.24,
    bays: 14,
    entrance: 7,
    storeys: [[0.53,3.25,0.72],[4.44,6.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.04,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "jaap-speyerstraat-141153-amsterdam",
  name: "Jaap Speyerstraat 141–153",
  description: "De gevel aan de waterzijde is circa 40,46 m breed met een uitstekende daklijst. Het model heeft 14 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000179/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
