// Pand bij Prinsengracht (177626) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177626",
  origin: [121032.71,486210.82],
  groundHeight: 43.675,
  groundSamplePoints: [[-3.187,-0.072],[2.851,-1.404]],
  groundNapM: 0.685,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.0719,-1.091,4.0284],
      [1.326,-1.8377,3.0026],
      [1.8152,0.3596,4.3743],
      [1.8152,0.3596,-0.55],
      [1.326,-1.8377,-0.55],
      [-2.0719,-1.091,-0.55],
      [0.3876,0.5607,4.7305],
      [-0.0823,1.5682,5.4662],
      [-1.4196,1.8587,5.8724],
      [-1.4196,1.8587,-0.55],
      [-0.0823,1.5682,-0.55],
      [0.3876,0.5607,-0.55],
      [-0.0823,1.5682,4.2017],
      [1.9792,1.1113,3.797],
      [1.9792,1.1113,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [9,10,11],
      [0,2,6],
      [11,3,5],
      [6,8,0],
      [5,9,11],
      [12,6,2],
      [3,11,10],
      [2,13,12],
      [10,14,3],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [6,12,7],
      [10,9,12],
      [12,9,7],
      [7,9,8],
      [9,5,8],
      [8,5,0],
      [3,14,2],
      [2,14,13],
      [14,10,13],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.031,-1.101],[1.37,-1.851]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.87,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.51,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-prinsengracht-177626-amsterdam",
  name: "Pand bij Prinsengracht (177626)",
  description: "De gevel aan de waterzijde is circa 3,48 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02518/equirectangular/panorama_4000.jpg"],
});
