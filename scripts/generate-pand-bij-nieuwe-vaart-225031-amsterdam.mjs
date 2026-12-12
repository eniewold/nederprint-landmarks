// Pand bij Nieuwe Vaart (225031) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012225031",
  origin: [124999.58,486678.75],
  groundHeight: 43.583,
  groundSamplePoints: [[-0.075,3.409],[1.232,3.429],[-1.383,3.39],[-0.091,4.459]],
  groundNapM: 0.593,
  parts: [
  {
    vertices: [
      [2.67,-2.015,-0.55],
      [-2.559,-2.096,-0.55],
      [-2.668,2.024,-0.55],
      [2.561,2.104,-0.55],
      [-2.559,-2.096,3.441],
      [2.67,-2.015,3.476],
      [2.561,2.104,3.345],
      [-2.668,2.024,3.31],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.56,2.099],[-2.67,2.02]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.29,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-225031-amsterdam",
  name: "Pand bij Nieuwe Vaart (225031)",
  description: "De gevel aan de waterzijde is circa 5,23 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000286/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
