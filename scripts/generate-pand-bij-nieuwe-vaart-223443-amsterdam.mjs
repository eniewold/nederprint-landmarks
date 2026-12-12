// Pand bij Nieuwe Vaart (223443) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012223443",
  origin: [124218.94,486666.35],
  groundHeight: 43.625,
  groundSamplePoints: [[-0.08,11.274],[-2.84,11.254],[2.68,11.295]],
  groundNapM: 0.635,
  parts: [
  {
    vertices: [
      [-5.443,-10.004,-0.55],
      [-5.591,9.893,-0.55],
      [5.449,9.975,-0.55],
      [5.596,-9.838,-0.55],
      [-2.261,9.917,-0.55],
      [2.4,9.952,-0.55],
      [2.524,-9.884,-0.55],
      [-2.169,-9.954,-0.55],
      [2.524,-9.884,5.427],
      [5.596,-9.838,2.416],
      [-2.261,9.917,5.244],
      [-5.591,9.893,2.018],
      [5.449,9.975,2.38],
      [-5.443,-10.004,2.128],
      [-2.169,-9.954,5.301],
      [2.4,9.952,5.369],
    ],
    faces: [
      [5,2,3],
      [4,7,1],
      [7,0,1],
      [6,5,3],
      [7,4,6],
      [5,6,4],
      [9,6,3],
      [6,9,8],
      [1,11,4],
      [10,4,11],
      [2,12,3],
      [9,3,12],
      [11,1,0],
      [0,13,11],
      [14,7,6],
      [6,8,14],
      [5,15,12],
      [12,2,5],
      [4,10,5],
      [15,5,10],
      [13,0,7],
      [7,14,13],
      [8,9,15],
      [12,15,9],
      [14,8,10],
      [15,10,8],
      [10,11,14],
      [13,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.45,9.965],[-5.59,9.883]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-223443-amsterdam",
  name: "Pand bij Nieuwe Vaart (223443)",
  description: "De gevel aan de waterzijde is circa 11,04 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000208/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
