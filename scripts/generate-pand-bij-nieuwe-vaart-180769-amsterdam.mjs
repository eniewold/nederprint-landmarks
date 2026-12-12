// Pand bij Nieuwe Vaart (180769) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180769",
  origin: [123523.46,486776.08],
  groundHeight: 44.765,
  groundSamplePoints: [[-3.061,-3.091],[-3.509,-2.648],[-2.614,-3.534],[-3.8,-3.837]],
  groundNapM: 1.775,
  parts: [
  {
    vertices: [
      [-1.221,-3.019,-0.55],
      [-3.01,-1.247,-0.55],
      [1.211,3.016,-0.55],
      [3.0,1.246,-0.55],
      [-3.01,-1.247,2.655],
      [-1.221,-3.019,3.223],
      [3.0,1.246,3.23],
      [1.211,3.016,2.662],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-3.006,-1.246],[-1.217,-3.017]],
    margin: 0.2,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-180769-amsterdam",
  name: "Pand bij Nieuwe Vaart (180769)",
  description: "De gevel aan de waterzijde is circa 2,52 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01481/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
