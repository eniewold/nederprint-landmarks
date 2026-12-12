// Nova Zemblastraat 75 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012070006",
  origin: [120711.84,489206.54],
  groundHeight: 43.721,
  groundSamplePoints: [[3.103,-3.732],[-4.364,-2.116]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [1.151,-6.37,-0.55],
      [-3.678,-5.326,-0.55],
      [-1.145,6.384,-0.55],
      [3.683,5.337,-0.55],
      [-3.678,-5.326,6.382],
      [1.151,-6.37,6.38],
      [3.683,5.337,6.404],
      [-1.145,6.384,6.405],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.678,-5.329],[1.15,-6.373]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.72],[4.09,5.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.34,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "nova-zemblastraat-75-amsterdam",
  name: "Nova Zemblastraat 75",
  description: "De gevel aan de waterzijde is circa 4,94 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001951/pano_0000_000164/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
