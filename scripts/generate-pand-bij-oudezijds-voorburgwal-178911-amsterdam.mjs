// Pand bij Oudezijds Voorburgwal (178911) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178911",
  origin: [121584.18,487315.33],
  groundHeight: 44.111,
  groundSamplePoints: [[2.101,-1.367],[2.52,-0.786],[1.683,-1.947],[2.953,-1.981]],
  groundNapM: 1.121,
  parts: [
  {
    vertices: [
      [-0.296,1.699,-0.55],
      [1.839,0.572,-0.55],
      [0.175,-1.583,-0.55],
      [0.244,-1.637,-0.55],
      [0.165,-1.749,-0.55],
      [-1.736,-0.745,-0.55],
      [1.839,0.572,5.492],
      [-0.296,1.699,5.526],
      [0.175,-1.583,5.364],
      [0.244,-1.637,5.362],
      [0.165,-1.749,5.355],
      [-1.736,-0.745,5.385],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [2,5,0],
      [5,2,4],
      [0,7,6],
      [6,1,0],
      [1,6,8],
      [8,2,1],
      [2,8,9],
      [9,3,2],
      [3,9,10],
      [10,4,3],
      [11,0,5],
      [0,11,7],
      [10,5,4],
      [5,10,11],
      [6,7,8],
      [10,9,8],
      [11,8,7],
      [11,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.169,-1.738],[1.843,0.584]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.72,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 5.36,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-oudezijds-voorburgwal-178911-amsterdam",
  name: "Pand bij Oudezijds Voorburgwal (178911)",
  description: "De gevel aan de waterzijde is circa 2,86 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02099/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
