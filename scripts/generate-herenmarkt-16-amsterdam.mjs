// Herenmarkt 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179841",
  origin: [121247.06,488109.92],
  groundHeight: 44.7,
  groundSamplePoints: [[-1.468,-3.947],[-2.271,-3.648],[-0.664,-4.246],[-1.834,-4.931]],
  groundNapM: 1.71,
  parts: [
  {
    vertices: [
      [-0.602,3.281,-0.55],
      [2.612,2.083,-0.55],
      [0.612,-3.286,-0.55],
      [-2.602,-2.09,-0.55],
      [2.612,2.083,3.278],
      [-0.602,3.281,3.266],
      [0.612,-3.286,3.253],
      [-2.602,-2.09,3.242],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.604,-2.084],[0.61,-3.28]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "herenmarkt-16-amsterdam",
  name: "Herenmarkt 16",
  description: "De gevel aan de waterzijde is circa 3,43 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02593/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
