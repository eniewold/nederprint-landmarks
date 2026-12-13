// Pand 100092398 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092398",
  origin: [120837.23,486233.7],
  groundHeight: 44.098,
  groundSamplePoints: [[-1.647,-1.465],[-2.23,-0.812],[-1.065,-2.118],[-2.431,-2.164]],
  groundNapM: 1.108,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.7538,-0.7304,13.3721],
      [-0.5761,1.884,13.37],
      [-1.8447,0.752,13.3703],
      [-1.8447,0.752,-0.55],
      [-0.5761,1.884,-0.55],
      [1.7538,-0.7304,-0.55],
      [0.4852,-1.8568,13.3724],
      [0.4852,-1.8568,-0.55],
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
    line: [[-1.805,0.74],[0.525,-1.872]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.15,0.72],[4.34,6.45,0.65],[7.46,9.57,0.65],[10.58,12.69,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.8,-0.732],[-0.53,1.877]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.15,0.72],[4.34,6.45,0.65],[7.46,9.57,0.65],[10.58,12.69,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092398-amsterdam",
  name: "Pand 100092398 (Amsterdam)",
  description: "Pand 100092398 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: [],
});
