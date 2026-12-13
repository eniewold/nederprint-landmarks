// Pand 12176859 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176859",
  origin: [120856.74,487201.61],
  groundHeight: 44.229,
  groundSamplePoints: [[-3.444,-1.195],[-3.553,-2.85],[-3.335,0.46],[-3.197,-0.292]],
  groundNapM: 1.239,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [0.3212,-4.7629,2.683],
      [2.3877,-4.9,3.5382],
      [2.9653,3.8469,3.5304],
      [2.9653,3.8469,-0.55],
      [2.3877,-4.9,-0.55],
      [0.3212,-4.7629,-0.55],
      [0.7114,3.9991,2.5992],
      [0.7114,3.9991,-0.55],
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
    line: [[0.711,3.999],[0.321,-4.763]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.15,0.523]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.321,-4.763],[2.388,-4.9]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176859-amsterdam",
  name: "Pand 12176859 (Amsterdam)",
  description: "Pand 12176859 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
