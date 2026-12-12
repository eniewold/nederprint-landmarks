// Pand bij Nieuwe Vaart (242939) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012242939",
  origin: [124317.77,486713.86],
  groundHeight: 43.66,
  groundSamplePoints: [[0.021,-4.408],[1.944,-4.399],[-1.902,-4.418],[0.026,-5.459]],
  groundNapM: 0.67,
  parts: [
  {
    vertices: [
      [-3.863,3.042,-0.55],
      [3.829,3.08,-0.55],
      [3.86,-3.029,-0.55],
      [-3.833,-3.068,-0.55],
      [3.829,3.08,3.287],
      [-3.863,3.042,3.003],
      [3.86,-3.029,3.727],
      [-3.833,-3.068,3.442],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-3.832,-3.078],[3.86,-3.039]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.44,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-242939-amsterdam",
  name: "Pand bij Nieuwe Vaart (242939)",
  description: "De gevel aan de waterzijde is circa 7,69 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000218/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
