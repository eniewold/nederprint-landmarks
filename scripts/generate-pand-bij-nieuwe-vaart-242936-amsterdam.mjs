// Pand bij Nieuwe Vaart (242936) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012242936",
  origin: [124293.92,486713.73],
  groundHeight: 43.563,
  groundSamplePoints: [[0.026,-4.4],[5.025,-4.375],[-4.974,-4.426],[0.031,-5.45]],
  groundNapM: 0.573,
  parts: [
  {
    vertices: [
      [10.017,-2.99,-0.55],
      [-9.981,-3.093,-0.55],
      [-10.013,3.017,-0.55],
      [9.986,3.12,-0.55],
      [-0.254,-3.042,-0.55],
      [-0.182,3.068,-0.55],
      [-0.182,3.068,3.055],
      [-10.013,3.017,3.049],
      [9.986,3.12,3.887],
      [-0.182,3.068,6.793],
      [-9.981,-3.093,3.734],
      [-0.254,-3.042,3.74],
      [10.017,-2.99,3.882],
      [-0.254,-3.042,6.817],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [2,7,5],
      [6,5,7],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [7,2,1],
      [1,10,7],
      [10,1,4],
      [4,11,10],
      [3,8,12],
      [12,0,3],
      [11,4,0],
      [11,12,13],
      [12,11,0],
      [9,6,11],
      [11,13,9],
      [7,10,11],
      [11,6,7],
      [12,8,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.981,-3.102],[10.018,-2.999]],
    margin: 0.24,
    bays: 8,
    entrance: 4,
    storeys: [[0.53,3.03,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.67,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-242936-amsterdam",
  name: "Pand bij Nieuwe Vaart (242936)",
  description: "De gevel aan de waterzijde is circa 20,0 m breed met een uitstekende daklijst. Het model heeft 8 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000215/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
