// Tweede Weteringdwarsstraat 56 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168281",
  origin: [121128.32,486045.64],
  groundHeight: 43.929,
  groundSamplePoints: [[1.598,7.276],[-0.379,7.699],[3.576,6.854],[1.817,8.303]],
  groundNapM: 0.939,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-2.6757,6.8142,13.2904],
      [-0.0579,-5.1617,13.148],
      [3.0789,-5.7832,13.1334],
      [3.0789,-5.7832,-0.55],
      [-0.0579,-5.1617,-0.55],
      [-2.6757,6.8142,-0.55],
      [5.231,5.1181,13.2647],
      [5.231,5.1181,-0.55],
      [-0.3688,-6.7359,13.1191],
      [-0.3688,-6.7359,-0.55],
      [-5.1746,-5.7915,13.1296],
      [-5.1746,-5.7915,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [0,10,8],
      [9,11,5],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
      [9,4,8],
      [8,4,1],
      [5,11,0],
      [0,11,10],
      [11,9,10],
      [10,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.271,5.111],[-2.639,6.801]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.12,0.609],[4.31,6.4,0.609],[7.41,9.49,0.609],[10.5,12.59,0.609]],
    depth: 0.41,
    arch: 0,
    crown: 13.23,
    sill: false,
    ledge: 3.64,
  },
  {
    line: [[-0.022,-5.169],[3.118,-5.789]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.09,0.72],[4.28,6.34,0.65],[7.35,9.4,0.65],[10.41,12.46,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-56-amsterdam",
  name: "Tweede Weteringdwarsstraat 56 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 56 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00512/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2"],
});
