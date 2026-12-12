// Pand bij Zoutkeetsgracht (176987) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176987",
  origin: [120970.4,489010.72],
  groundHeight: 43.876,
  groundSamplePoints: [[-0.618,7.66],[-1.989,7.555],[0.753,7.764],[-0.698,8.707]],
  groundNapM: 0.886,
  parts: [
  {
    vertices: [
      [3.26,-6.082,-0.55],
      [-2.222,-6.531,-0.55],
      [-3.257,6.108,-0.55],
      [2.226,6.526,-0.55],
      [-2.222,-6.531,2.757],
      [3.26,-6.082,3.036],
      [2.226,6.526,3.015],
      [-3.257,6.108,2.736],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.227,6.523],[-3.257,6.104]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zoutkeetsgracht-176987-amsterdam",
  name: "Pand bij Zoutkeetsgracht (176987)",
  description: "De gevel aan de waterzijde is circa 5,5 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00483/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
