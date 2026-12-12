// Olympisch Stadion 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254573",
  origin: [118651.07,483928.5],
  groundHeight: 43.718,
  groundSamplePoints: [[0.498,-2.415],[-0.952,-2.717],[1.949,-2.113],[0.712,-3.443]],
  groundNapM: 0.728,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.68,-1.688,-0.55],
      [-3.134,0.497,-0.55],
      [2.667,1.704,-0.55],
      [3.122,-0.48,-0.55],
      [-2.68,-1.688,2.443],
      [3.122,-0.48,2.46],
      [2.667,1.704,2.565],
      [-3.134,0.497,2.548],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.678,-1.697],[3.125,-0.49]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olympisch-stadion-33-amsterdam",
  name: "Olympisch Stadion 33",
  description: "De gevel aan de waterzijde is circa 5,93 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001966/pano_0000_000251/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
