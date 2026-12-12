// Pand bij Le Mairegracht (232355) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012232355",
  origin: [120721.62,489206.36],
  groundHeight: 43.941,
  groundSamplePoints: [[-1.157,-5.319],[-0.097,-5.548],[-2.217,-5.09],[-1.379,-6.345]],
  groundNapM: 0.951,
  parts: [
  {
    vertices: [
      [-1.26,4.468,-0.55],
      [2.996,3.544,-0.55],
      [1.248,-4.454,-0.55],
      [-2.991,-3.538,-0.55],
      [2.996,3.544,3.628],
      [-1.26,4.468,3.49],
      [1.248,-4.454,3.632],
      [-2.991,-3.538,3.494],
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
    line: [[-2.992,-3.541],[1.248,-4.458]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.84,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.48,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-le-mairegracht-232355-amsterdam",
  name: "Pand bij Le Mairegracht (232355)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001951/pano_0000_000163/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
