// Pand bij Noordelijke Singel (184497) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012184497",
  origin: [121879.87,491494.51],
  groundHeight: 44.491,
  groundSamplePoints: [[3.751,-1.041],[4.422,1.38],[3.08,-3.462],[4.763,-1.322]],
  groundNapM: 1.501,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 15 m².",
  parts: [
  {
    vertices: [
      [1.91,4.695,-0.55],
      [-0.655,-5.019,-0.55],
      [-3.763,-4.158,-0.55],
      [-2.739,-0.317,-0.55],
      [-1.12,5.528,-0.55],
      [-2.739,-0.317,2.651],
      [-3.763,-4.158,2.662],
      [-0.655,-5.019,2.656],
      [-1.12,5.528,2.634],
      [1.91,4.695,2.629],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [5,3,2],
      [2,6,5],
      [7,2,1],
      [2,7,6],
      [8,4,3],
      [3,5,8],
      [4,8,9],
      [9,0,4],
      [0,9,1],
      [7,1,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.655,-5.019],[1.91,4.695]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,1.96,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-noordelijke-singel-184497-amsterdam",
  name: "Pand bij Noordelijke Singel (184497)",
  description: "De gevel aan de waterzijde is circa 10,05 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00135/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
