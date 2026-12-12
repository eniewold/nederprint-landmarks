// Pand bij Nieuwe Vaart (242937) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012242937",
  origin: [124306.42,486713.8],
  groundHeight: 43.549,
  groundSamplePoints: [[0.025,-4.406],[1.275,-4.4],[-1.225,-4.413],[0.03,-5.456]],
  groundNapM: 0.559,
  parts: [
  {
    vertices: [
      [-2.514,3.05,-0.55],
      [2.486,3.076,-0.55],
      [2.518,-3.034,-0.55],
      [-2.483,-3.06,-0.55],
      [2.486,3.076,3.067],
      [-2.514,3.05,3.466],
      [2.518,-3.034,3.554],
      [-2.483,-3.06,3.953],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.482,-3.069],[2.518,-3.044]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.94,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.58,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-242937-amsterdam",
  name: "Pand bij Nieuwe Vaart (242937)",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000217/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
