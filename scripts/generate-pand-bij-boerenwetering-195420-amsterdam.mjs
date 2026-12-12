// Pand bij Boerenwetering (195420) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012195420",
  origin: [120845.1,484145.31],
  groundHeight: 43.315,
  groundSamplePoints: [[-2.455,0.218],[-2.527,-0.589],[-2.383,1.025],[-3.501,0.312]],
  groundNapM: 0.325,
  parts: [
  {
    vertices: [
      [1.242,1.519,-0.55],
      [0.953,-1.71,-0.55],
      [-1.258,-1.51,-0.55],
      [-0.97,1.717,-0.55],
      [1.242,1.519,2.992],
      [-0.97,1.717,2.924],
      [-1.258,-1.51,2.941],
      [0.953,-1.71,3.008],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [5,3,2],
      [2,6,5],
      [6,2,1],
      [1,7,6],
      [0,4,1],
      [7,1,4],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.966,1.712],[-1.255,-1.516]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.26,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-195420-amsterdam",
  name: "Pand bij Boerenwetering (195420)",
  description: "De gevel aan de waterzijde is circa 3,24 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000042/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
