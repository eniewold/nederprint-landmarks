// Pand bij Profiltigracht (207193) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012207193",
  origin: [128463.2,485397.78],
  groundHeight: 45.223,
  groundSamplePoints: [[-3.063,-2.633],[2.216,3.378]],
  groundNapM: 2.233,
  parts: [
  {
    vertices: [
      [0.9,2.734,-0.55],
      [2.599,1.242,-0.55],
      [-0.898,-2.74,-0.55],
      [-2.596,-1.249,-0.55],
      [2.599,1.242,2.515],
      [0.9,2.734,2.817],
      [-0.898,-2.74,2.841],
      [-2.596,-1.249,3.142],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.9,2.737],[-2.597,-1.246]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.17,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-profiltigracht-207193-amsterdam",
  name: "Pand bij Profiltigracht (207193)",
  description: "De gevel aan de waterzijde is circa 5,3 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/05/18/TMX7316010203-000743/pano_0000_000464/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
