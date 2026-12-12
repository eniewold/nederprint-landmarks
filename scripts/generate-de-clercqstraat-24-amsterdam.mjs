// De Clercqstraat 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156758",
  origin: [119891.89,487186.34],
  groundHeight: 45.061,
  groundSamplePoints: [[2.881,-7.892],[1.462,-8.412],[4.3,-7.372],[3.243,-8.878]],
  groundNapM: 2.071,
  parts: [
  {
    vertices: [
      [-5.246,5.59,-0.55],
      [0.435,7.659,-0.55],
      [5.256,-5.588,-0.55],
      [-0.421,-7.669,-0.55],
      [0.944,6.258,-0.55],
      [-4.766,4.27,-0.55],
      [0.435,7.659,13.221],
      [-5.246,5.59,13.19],
      [-4.766,4.27,13.229],
      [-4.766,4.27,15.891],
      [-0.421,-7.669,16.609],
      [0.944,6.258,15.923],
      [0.944,6.258,13.261],
      [5.256,-5.588,16.635],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [8,5,3],
      [8,10,9],
      [10,8,3],
      [8,9,12],
      [11,12,9],
      [1,6,4],
      [12,4,6],
      [10,3,2],
      [2,13,10],
      [12,11,13],
      [2,4,12],
      [12,13,2],
      [7,8,6],
      [12,6,8],
      [9,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.422,-7.665],[5.255,-5.584]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.15,0.72],[4.34,6.48,0.65],[7.49,9.62,0.65],[10.63,12.77,0.65],[13.78,15.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.56,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-clercqstraat-24-amsterdam",
  name: "De Clercqstraat 24",
  description: "De gevel aan de waterzijde is circa 6,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00430/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
