// Hoogte Kadijk 89–93 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180982",
  origin: [123008.24,486863.64],
  groundHeight: 44.732,
  groundSamplePoints: [[3.992,6.624],[2.536,7.501],[5.448,5.746],[4.534,7.523]],
  groundNapM: 1.742,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-3.2497,-5.5053,14.9996],
      [6.1553,3.7255,10.4777],
      [3.309,5.4405,15.0907],
      [3.309,5.4405,-0.55],
      [6.1553,3.7255,-0.55],
      [-3.2497,-5.5053,-0.55],
      [0.3326,7.2341,10.4065],
      [0.3326,7.2341,-0.55],
      [-0.4325,-7.2106,10.4159],
      [-0.4325,-7.2106,-0.55],
      [-6.2554,-3.692,10.2669],
      [-6.2554,-3.692,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [10,0,6],
      [7,5,11],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [5,9,0],
      [0,9,8],
      [9,4,8],
      [8,4,1],
      [7,11,6],
      [6,11,10],
      [11,5,10],
      [10,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.204,-3.703],[-0.38,-7.215]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.75,0.524],[4.38,6.74,0.524],[7.75,10.12,0.524]],
    depth: 0.41,
    arch: 0,
    crown: 11.04,
    sill: false,
    ledge: 3.99,
  },
  {
    line: [[6.207,3.712],[0.383,7.223]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.6,0.524],[3.79,5.35,0.524],[6.36,7.92,0.524],[8.93,10.49,0.524]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-8993-amsterdam",
  name: "Hoogte Kadijk 89–93 (Amsterdam)",
  description: "Hoogte Kadijk 89–93 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00639/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2"],
});
