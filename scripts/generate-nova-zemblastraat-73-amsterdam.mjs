// Nova Zemblastraat 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012075901",
  origin: [120716.68,489205.5],
  groundHeight: 44.03,
  groundSamplePoints: [[-4.376,-2.121],[3.101,-3.739]],
  groundNapM: 1.04,
  parts: [
  {
    vertices: [
      [1.148,-6.376,-0.55],
      [-3.689,-5.33,-0.55],
      [-1.157,6.377,-0.55],
      [3.68,5.328,-0.55],
      [-3.689,-5.33,6.081],
      [1.148,-6.376,6.092],
      [3.68,5.328,6.1],
      [-1.157,6.377,6.088],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-3.69,-5.333],[1.148,-6.379]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.04,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "nova-zemblastraat-73-amsterdam",
  name: "Nova Zemblastraat 73",
  description: "De gevel aan de waterzijde is circa 4,95 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001951/pano_0000_000175/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
