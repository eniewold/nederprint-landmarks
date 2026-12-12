// Veemarkt 76 · pand 242931 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012242931",
  origin: [124261.44,486713.57],
  groundHeight: 43.564,
  groundSamplePoints: [[0.026,-4.406],[1.266,-4.4],[-1.214,-4.413],[0.031,-5.457]],
  groundNapM: 0.574,
  parts: [
  {
    vertices: [
      [2.498,-3.035,-0.55],
      [-2.462,-3.06,-0.55],
      [-2.492,3.051,-0.55],
      [2.467,3.075,-0.55],
      [-2.462,-3.06,3.876],
      [2.498,-3.035,3.52],
      [2.467,3.075,3.192],
      [-2.492,3.051,3.549],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-2.461,-3.069],[2.499,-3.044]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.54,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-76-12242931-amsterdam",
  name: "Veemarkt 76 · pand 242931",
  description: "De gevel aan de waterzijde is circa 4,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000212/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
