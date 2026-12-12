// Tussen de Bogen 26 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167834",
  origin: [120989.04,488558.09],
  groundHeight: 44.089,
  groundSamplePoints: [[4.952,5.498],[7.497,3.131],[2.406,7.864],[5.667,6.267]],
  groundNapM: 1.099,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":505,"delta":[0.05,0.12,0.19],"roofFraction":1.0,"measured":5.9,"model":5.95},
  courts: 0,
  parts: [
  {
    vertices: [
      [-9.131,0.211,4.9049],
      [1.063,-9.242,4.89],
      [9.124,-0.224,4.7946],
      [9.124,-0.224,-0.55],
      [1.063,-9.242,-0.55],
      [-9.131,0.211,-0.55],
      [-1.059,9.242,4.8094],
      [-1.059,9.242,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [6,0,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.124,-0.224],[-1.059,9.242]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.12,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.76,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-26-amsterdam",
  name: "Tussen de Bogen 26",
  description: "De gevel aan de waterzijde is circa 13,9 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000216/equirectangular/panorama_4000.jpg"],
});
