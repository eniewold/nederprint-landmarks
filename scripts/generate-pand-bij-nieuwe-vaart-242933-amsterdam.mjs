// Pand bij Nieuwe Vaart (242933) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012242933",
  origin: [124271.42,486713.62],
  groundHeight: 43.559,
  groundSamplePoints: [[0.026,-4.405],[1.276,-4.399],[-1.224,-4.412],[0.031,-5.455]],
  groundNapM: 0.569,
  parts: [
  {
    vertices: [
      [2.519,-3.033,-0.55],
      [-2.482,-3.059,-0.55],
      [-2.513,3.051,-0.55],
      [2.487,3.077,-0.55],
      [-2.482,-3.059,3.737],
      [2.519,-3.033,3.738],
      [2.487,3.077,3.074],
      [-2.513,3.051,3.073],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.481,-3.068],[2.519,-3.043]],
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
  slug: "pand-bij-nieuwe-vaart-242933-amsterdam",
  name: "Pand bij Nieuwe Vaart (242933)",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000213/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
