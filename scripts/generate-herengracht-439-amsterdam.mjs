// Herengracht 439 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251815",
  origin: [121019.47,486673.9],
  groundHeight: 43.72,
  groundSamplePoints: [[0.991,3.347],[-2.497,-2.459]],
  groundNapM: 0.73,
  parts: [
  {
    vertices: [
      [-0.452,2.621,-0.55],
      [2.548,0.826,-0.55],
      [0.445,-2.662,-0.55],
      [-2.555,-0.867,-0.55],
      [2.548,0.826,4.386],
      [-0.452,2.621,4.367],
      [0.445,-2.662,4.431],
      [-2.555,-0.867,4.413],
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
    line: [[-0.452,2.637],[-2.554,-0.852]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.7,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.34,
    sill: true,
    ledge: null,
  },
  {
    line: [[-2.554,-0.852],[0.446,-2.646]],
    margin: 0.28,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.73,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-439-amsterdam",
  name: "Herengracht 439",
  description: "De gevel aan de waterzijde is circa 4,07 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/05/04/TMX7316010203-000707/pano_0000_000527/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
