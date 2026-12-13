export const communityBuckets = [
  { slug: "community-events", title: "Community Activities", category: "Get involved", description: "There are numerous community activities planned throughout the year. See current activities and flyers, and find out how to get involved." },
  { slug: "community-watch", title: "Community Watch", category: "Stay connected", description: "A community watch is an organized group of Pine Valley residents who work together with law enforcement to prevent crime and improve neighborhood safety." },
  { slug: "fire-department", title: "Fire Department", category: "Serve your community", description: "Fire prevention, department updates, and volunteer information." },
  { slug: "pvssd", title: "Pine Valley Special Service District", category: "PVSSD", description: "The PVSSD oversees the Pine Valley Fire Department." },
  { slug: "pvlad", title: "Pine Valley Local Administration District", category: "PVLAD", description: "The PVLAD board’s mission is to enhance the “sense of place” in Pine Valley, interfacing with other government agencies." },
  { slug: "overlay-zone", title: "Pine Valley Overlay Zone", category: "Planning & preservation", description: "The Overlay Zone guides future development in a way that maintains Pine Valley’s rural, historical, and mountain village character and preserves its open meadows, agricultural lands, and scenic vistas." },
  { slug: "community-resources", title: "Community Resources", category: "Useful links", description: "Helpful links for Pine Valley history, recreation, and local water data." },
];

export const resourceLinks = [
  { label: "Pine Valley Water Quality Protection Study", href: "https://wcwcd.gov/customers/wastewater/", external: true, description: "Available on the Washington County Water Conservancy District website; scroll down to Septic Density Studies." },
  { label: "Dixie National Forest", href: "https://www.fs.usda.gov/detailfull/dixie/home/?cid=fseprd1013358", external: true },
  { label: "Santa Clara River Water Data", href: "https://waterdata.usgs.gov/nwis/uv?site_no=09409100", external: true },
];

const navigationLabels = { pvssd: "PVSSD", pvlad: "PVLAD", "overlay-zone": "Overlay Zone" };

export const navigation = [
  { label: "Home", href: "/" },
  ...communityBuckets.filter(({ slug }) => slug !== "community-resources").map(({ slug, title }) => ({
    label: navigationLabels[slug] ?? title,
    href: `/${slug}/`,
  })),
];

export const webmasterEmail = "pine.valley.webmaster@gmail.com";
export const fraudReportUrl = "https://www.washco.utah.gov/departments/auditor/report-fraud-waste-abuse/";
