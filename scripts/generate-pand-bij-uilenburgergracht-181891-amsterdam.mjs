// Pand bij Uilenburgergracht (181891) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181891",
  origin: [122201.62,487025.9],
  groundHeight: 43.803,
  groundSamplePoints: [[1.762,-2.575],[3.149,-1.627],[0.374,-3.524]],
  groundNapM: 0.813,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.8189,-3.3456,2.359],
      [3.7275,0.449,2.3653],
      [1.7253,3.3749,2.3641],
      [1.7253,3.3749,-0.55],
      [3.7275,0.449,-0.55],
      [-1.8189,-3.3456,-0.55],
      [-3.8211,-0.4198,2.3578],
      [-3.8211,-0.4198,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.776,-3.357],[3.776,0.436]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.27513574451890266]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-uilenburgergracht-181891-amsterdam",
  name: "Pand bij Uilenburgergracht (181891)",
  description: "De gevel aan de waterzijde is circa 6,72 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000587/equirectangular/panorama_4000.jpg"],
});
