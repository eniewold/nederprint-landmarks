// Nassaukade 920 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012202239",
  origin: [120202.23,486873.78],
  groundHeight: 44.531,
  groundSamplePoints: [[-2.108,3.723],[-2.758,3.156]],
  groundNapM: 1.541,
  parts: [
  {
    vertices: [
      [-0.569,3.27,-0.55],
      [3.172,-1.014,-0.55],
      [0.572,-3.285,-0.55],
      [-3.169,1.0,-0.55],
      [0.572,-3.285,3.634],
      [3.172,-1.014,3.647],
      [-3.169,1.0,3.661],
      [-0.569,3.27,3.674],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.17,-1.01],[-0.57,3.274]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.61,
    sill: true,
    ledge: null,
  },
  {
    line: [[-0.57,3.274],[-3.17,1.004]],
    margin: 0.28,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.98,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-920-amsterdam",
  name: "Nassaukade 920",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001968/pano_0000_000053/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
