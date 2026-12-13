// Pand 12176514 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012176514",
  origin: [120927.51,488418.63],
  groundHeight: 43.882,
  groundSamplePoints: [[1.691,-1.58],[1.216,-2.087],[2.166,-1.073],[2.457,-2.298]],
  groundNapM: 0.892,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120922,488413,120933,488424&WIDTH=22&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.655,0.355,1.813],
      [0.235,1.66,1.813],
      [-0.245,-1.67,1.813],
      [-0.245,-1.67,-0.55],
      [0.235,1.66,-0.55],
      [1.655,0.355,-0.55],
      [-1.655,-0.355,1.813],
      [-1.655,-0.355,-0.55],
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
await building.save("pand-12176514-amsterdam", "Pand 12176514 (Amsterdam)", "Pand 12176514 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
