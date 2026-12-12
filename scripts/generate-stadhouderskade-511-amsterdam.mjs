// Stadhouderskade 511 in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012215802",
  origin: [120777.91,486058.28],
  groundHeight: 43.77,
  groundSamplePoints: [[2.414,-1.792],[-2.289,-1.81]],
  groundNapM: 0.78,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  courts: 0,
  parts: [
  {
    vertices: [
      [0.2388,2.1938,3.5813],
      [-2.2318,0.2482,5.5962],
      [-0.3067,-2.1823,5.4484],
      [-0.3067,-2.1823,-0.55],
      [-2.2318,0.2482,-0.55],
      [0.2388,2.1938,-0.55],
      [2.152,-0.2366,3.4336],
      [2.152,-0.2366,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [2,6,0],
      [5,7,3],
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
    line: [[2.193,-0.246],[0.273,2.187]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.11,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.75,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.273,2.187],[-2.19,0.243]],
    margin: 0.25,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.37,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-511-amsterdam",
  name: "Stadhouderskade 511",
  description: "De gevel aan de waterzijde is circa 3,1 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001968/pano_0000_000161/equirectangular/panorama_4000.jpg"],
});
