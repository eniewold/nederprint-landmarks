// Hazenstraat 65 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100093068",
  origin: [120495.09,487005.56],
  groundHeight: 43.308,
  groundSamplePoints: [[-3.783,-1.666],[-4.172,-0.77],[-3.394,-2.563],[-4.746,-2.084]],
  groundNapM: 0.318,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [3.2838,-0.6464,8.365],
      [2.245,1.7153,11.9555],
      [-2.6963,-0.8628,11.879],
      [-2.6963,-0.8628,-0.55],
      [2.245,1.7153,-0.55],
      [3.2838,-0.6464,-0.55],
      [1.7072,2.9318,9.7522],
      [1.7072,2.9318,-0.55],
      [-3.3633,0.6753,9.0984],
      [-3.3633,0.6753,-0.55],
      [-1.8091,-2.9075,8.774],
      [-1.8091,-2.9075,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,2,6],
      [7,3,9],
      [2,10,0],
      [5,11,3],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,9,6],
      [6,9,8],
      [9,3,8],
      [8,3,2],
      [3,11,2],
      [2,11,10],
      [11,5,10],
      [10,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.322,0.664],[-1.767,-2.922]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,2.83,0.72],[3.86,5.14,0.58],[6.08,7.35,0.58],[8.25,9.53,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.89,
    sill: true,
    ledge: 3.07,
    top: {"center":1.95,"width":2.83,"peak":12.28,"eave":9.74,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-65-amsterdam",
  name: "Hazenstraat 65 (Amsterdam)",
  description: "Hazenstraat 65 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00530/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2"],
});
