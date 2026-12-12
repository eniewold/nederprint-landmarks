// Pand bij Zwanenburgwal (254459) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254459",
  origin: [121879.93,486862.96],
  groundHeight: 43.997,
  groundSamplePoints: [[-3.566,2.427],[-3.953,1.86],[-3.178,2.995],[-4.433,3.019]],
  groundNapM: 1.007,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [1.679,-2.809,-0.55],
      [-3.226,0.518,-0.55],
      [-1.675,2.789,-0.55],
      [3.222,-0.534,-0.55],
      [1.679,-2.809,3.158],
      [3.222,-0.534,3.145],
      [-1.675,2.789,3.106],
      [-3.226,0.518,3.119],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.676,2.802],[-3.226,0.531]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.43,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zwanenburgwal-254459-amsterdam",
  name: "Pand bij Zwanenburgwal (254459)",
  description: "De gevel aan de waterzijde is circa 2,75 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03729/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
