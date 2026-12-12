// Pand bij Plantage Muidergracht (180604) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180604",
  origin: [123128.26,486376.59],
  groundHeight: 43.64,
  groundSamplePoints: [[2.659,0.802],[-1.752,-2.201]],
  groundNapM: 0.65,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.13,0.7377,5.7636],
      [-0.1921,-2.1723,4.2985],
      [2.0363,-0.6897,4.3686],
      [2.0363,-0.6897,-0.55],
      [-0.1921,-2.1723,-0.55],
      [-2.13,0.7377,-0.55],
      [0.1893,1.8004,5.6573],
      [0.1893,1.8004,-0.55],
      [-0.0352,2.1283,5.8236],
      [-0.0352,2.1283,-0.55],
      [0.3228,1.8924,5.6675],
      [0.3228,1.8924,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [6,8,0],
      [5,9,7],
      [10,6,2],
      [3,7,11],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [7,9,6],
      [6,9,8],
      [9,5,8],
      [8,5,0],
      [3,11,2],
      [2,11,10],
      [11,7,10],
      [10,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.144,-2.184],[2.089,-0.703]],
    margin: 0.21,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.84,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-plantage-muidergracht-180604-amsterdam",
  name: "Pand bij Plantage Muidergracht (180604)",
  description: "De gevel aan de waterzijde is circa 2,68 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000834/equirectangular/panorama_4000.jpg"],
});
