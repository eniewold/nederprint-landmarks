// Mauritskade 101 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012156143",
  origin: [123533.55,486432.07],
  groundHeight: 43.555,
  groundSamplePoints: [[-4.301,5.447],[-3.105,6.365],[-5.497,4.529],[-4.94,6.28]],
  groundNapM: 0.565,
  parts: [
  {
    vertices: [
      [6.327,-3.452,-0.55],
      [0.271,-5.466,-0.55],
      [-5.875,2.538,-0.55],
      [-1.091,6.211,-0.55],
      [-3.452,4.398,-0.55],
      [3.2,-4.492,-0.55],
      [-1.091,6.211,12.091],
      [-3.452,4.398,14.963],
      [-5.875,2.538,12.118],
      [0.271,-5.466,12.242],
      [6.327,-3.452,11.955],
      [3.2,-4.492,14.971],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [5,4,3],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,10],
      [10,0,3],
      [10,5,0],
      [5,10,11],
      [9,1,5],
      [5,11,9],
      [6,7,11],
      [11,10,6],
      [7,8,9],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.271,-5.466],[6.327,-3.452]],
    bays: 3,
    margin: 0.4,
    entrance: 1,
    storeys: [[0.81,3.4,0.57,3,0.37],[4.42,6.45,0.57,3,0],[7.47,9.5,0.57,3,0],[10.52,12.56,0.57,3,0]],
    depth: 0.41,
    bands: [3.99,13.06],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-1.091,6.211],[-5.875,2.538]],
    bays: 2,
    margin: 0.42,
    entrance: -1,
    storeys: [[0.81,3.31,0.57,2,0.37],[4.33,6.3,0.57,2,0],[7.32,9.29,0.57,2,0],[10.31,12.28,0.57,2,0]],
    depth: 0.41,
    bands: [3.9,12.78],
    sill: true,
    pilasters: 0,
  },
];

// De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "mauritskade-101-amsterdam",
  name: "Mauritskade 101",
  description: "De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00750/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003685/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_003679/equirectangular/panorama_4000.jpg"],
});
