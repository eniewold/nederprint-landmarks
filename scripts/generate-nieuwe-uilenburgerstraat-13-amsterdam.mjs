// Nieuwe Uilenburgerstraat 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182655",
  origin: [122270.63,487078.32],
  groundHeight: 43.473,
  groundSamplePoints: [[6.494,-1.403],[7.366,-0.818]],
  groundNapM: 0.483,
  parts: [
  {
    vertices: [
      [1.27,-6.845,-0.55],
      [-6.22,4.31,-0.55],
      [-2.131,7.056,-0.55],
      [1.78,1.23,-0.55],
      [2.684,1.836,-0.55],
      [6.27,-3.505,-0.55],
      [1.27,-6.845,3.36],
      [6.27,-3.505,3.296],
      [2.684,1.836,3.277],
      [1.78,1.23,3.288],
      [-2.131,7.056,3.266],
      [-6.22,4.31,3.318],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,0,5],
      [0,7,6],
      [4,8,5],
      [7,5,8],
      [3,9,8],
      [8,4,3],
      [2,10,3],
      [9,3,10],
      [1,11,10],
      [10,2,1],
      [11,1,0],
      [0,6,11],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.343,-4.065],[-2.109,7.037]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.6,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
    step: 0.83,
  },
  {
    line: [[1.27,-6.831],[6.27,-3.491]],
    margin: 0.48,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.63,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-uilenburgerstraat-13-amsterdam",
  name: "Nieuwe Uilenburgerstraat 13",
  description: "De gevel aan de waterzijde is circa 13,37 m breed. Het model heeft 5 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000576/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
