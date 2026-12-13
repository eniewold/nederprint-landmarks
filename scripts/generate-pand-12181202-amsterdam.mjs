// Pand 12181202 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012181202",
  origin: [122412.62,487117.86],
  groundHeight: 44.283,
  groundSamplePoints: [[-1.781,1.541],[-1.293,2.104],[-2.269,0.978],[-2.575,2.229]],
  groundNapM: 1.293,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122407,487113,122418,487123&WIDTH=22&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [0.215,1.785,1.719],
      [-1.735,-0.47,1.719],
      [1.74,0.46,1.719],
      [1.74,0.46,-0.55],
      [-1.735,-0.47,-0.55],
      [0.215,1.785,-0.55],
      [-0.21,-1.79,1.719],
      [-0.21,-1.79,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12181202-amsterdam", "Pand 12181202 (Amsterdam)", "Pand 12181202 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
