// Hoogte Kadijk 95 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180979",
  origin: [123013.33,486860.57],
  groundHeight: 45.555,
  groundSamplePoints: [[-3.973,-6.624],[-2.875,-7.286],[-5.07,-5.963],[-4.515,-7.523]],
  groundNapM: 2.565,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-3.2588,-5.5002,13.0476],
      [5.431,4.1656,9.356],
      [3.2321,5.4942,13.1781],
      [3.2321,5.4942,-0.55],
      [5.431,4.1656,-0.55],
      [-3.2588,-5.5002,-0.55],
      [-5.5238,-4.1391,9.2334],
      [-5.5238,-4.1391,-0.55],
      [-1.1274,-6.7806,9.3523],
      [-1.1274,-6.7806,-0.55],
      [1.0649,6.796,9.5382],
      [1.0649,6.796,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [2,10,6],
      [7,11,3],
      [4,3,1],
      [1,3,2],
      [7,5,6],
      [6,5,0],
      [5,9,0],
      [0,9,8],
      [9,4,8],
      [8,4,1],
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
    line: [[-5.47,-4.145],[-1.081,-6.791]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.89,0.557],[4.41,6.31,0.557],[7.77,9.67,0.557]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.03,
    sill: true,
    ledge: 4.13,
  },
  {
    line: [[5.479,4.153],[1.117,6.782]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.73,0.554],[4.81,6.79,0.554],[7.69,9.67,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-95-amsterdam",
  name: "Hoogte Kadijk 95 (Amsterdam)",
  description: "Hoogte Kadijk 95 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00639/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2"],
});
