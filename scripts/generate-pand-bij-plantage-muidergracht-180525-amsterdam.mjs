// Pand bij Plantage Muidergracht (180525) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180525",
  origin: [123265.28,486527.1],
  groundHeight: 43.0,
  groundSamplePoints: [[1.38,3.124],[-0.03,3.747],[2.791,2.502],[1.804,4.085]],
  groundNapM: 0.01,
  parts: [
  {
    vertices: [
      [3.653,0.643,-0.55],
      [1.925,-3.149,-0.55],
      [-3.658,-0.609,-0.55],
      [-1.99,3.133,-0.55],
      [1.925,-3.149,3.765],
      [3.653,0.643,3.385],
      [-1.99,3.133,3.459],
      [-3.658,-0.609,3.832],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.656,0.644],[-1.986,3.134]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.77,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.41,
    sill: true,
    ledge: null,
  },
  {
    line: [[1.929,-3.148],[3.656,0.644]],
    margin: 0.33,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.79,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-plantage-muidergracht-180525-amsterdam",
  name: "Pand bij Plantage Muidergracht (180525)",
  description: "De gevel aan de waterzijde is circa 6,17 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000810/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
