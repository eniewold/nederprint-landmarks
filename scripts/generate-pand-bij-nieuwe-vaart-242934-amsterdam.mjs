// Pand bij Nieuwe Vaart (242934) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012242934",
  origin: [124276.42,486713.65],
  groundHeight: 43.56,
  groundSamplePoints: [[0.026,-4.41],[1.276,-4.404],[-1.224,-4.417],[0.031,-5.46]],
  groundNapM: 0.57,
  parts: [
  {
    vertices: [
      [-2.513,3.047,-0.55],
      [2.487,3.073,-0.55],
      [2.519,-3.037,-0.55],
      [-2.481,-3.063,-0.55],
      [2.487,3.073,3.07],
      [-2.513,3.047,3.072],
      [2.519,-3.037,3.736],
      [-2.481,-3.063,3.739],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.481,-3.073],[2.519,-3.047]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.67,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-242934-amsterdam",
  name: "Pand bij Nieuwe Vaart (242934)",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000214/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
