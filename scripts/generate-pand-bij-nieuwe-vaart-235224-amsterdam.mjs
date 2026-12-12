// Pand bij Nieuwe Vaart (235224) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012235224",
  origin: [124198.3,486712.55],
  groundHeight: 43.67,
  groundSamplePoints: [[-0.005,-2.848],[1.263,-2.852],[-1.272,-2.845],[-0.007,-3.899]],
  groundNapM: 0.68,
  parts: [
  {
    vertices: [
      [2.542,1.505,-0.55],
      [2.533,-1.495,-0.55],
      [-2.537,-1.482,-0.55],
      [-2.528,1.518,-0.55],
      [2.533,-1.495,2.844],
      [2.542,1.505,2.251],
      [-2.528,1.518,2.252],
      [-2.537,-1.482,2.845],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.536,-1.492],[2.534,-1.505]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.12,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-235224-amsterdam",
  name: "Pand bij Nieuwe Vaart (235224)",
  description: "De gevel aan de waterzijde is circa 5,07 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000206/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
