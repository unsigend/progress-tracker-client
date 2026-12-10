const BASE_IMAGE_URL = "/image/university-logo";

/**
 * UniversityLogo - Interface for university logo data
 */
export interface UniversityLogo {
  name: string;
  url: string;
  value: string;
  /** Hidden from the "Browse By University" grid when false */
  featured?: boolean;
}

/**
 * universityLogos - The data for the university logos
 */
export const universityLogos: UniversityLogo[] = [
  {
    name: "Berkeley",
    url: `${BASE_IMAGE_URL}/berkeley.jpeg`,
    value: "Berkeley",
  },
  {
    name: "CMU",
    url: `${BASE_IMAGE_URL}/CMU.jpeg`,
    value: "CMU",
  },
  {
    name: "Harvard",
    url: `${BASE_IMAGE_URL}/harvard.svg`,
    value: "Harvard",
  },
  {
    name: "MIT",
    url: `${BASE_IMAGE_URL}/MIT.jpeg`,
    value: "MIT",
  },
  {
    name: "Princeton",
    url: `${BASE_IMAGE_URL}/princeton.svg`,
    value: "Princeton",
  },
  {
    name: "Stanford",
    url: `${BASE_IMAGE_URL}/Stanford.jpeg`,
    value: "Stanford",
  },
  {
    name: "UW Madison",
    url: `${BASE_IMAGE_URL}/uw-madison.svg`,
    value: "UW Madison",
    featured: false,
  },
  {
    name: "Brown",
    url: `${BASE_IMAGE_URL}/brown.svg`,
    value: "Brown",
    featured: false,
  },
  {
    name: "Cornell",
    url: `${BASE_IMAGE_URL}/cornell.svg`,
    value: "Cornell",
    featured: false,
  },
  {
    name: "Caltech",
    url: `${BASE_IMAGE_URL}/caltech.svg`,
    value: "Caltech",
    featured: false,
  },
  {
    name: "ASU",
    url: `${BASE_IMAGE_URL}/asu.svg`,
    value: "ASU",
    featured: false,
  },
  {
    name: "UCSD",
    url: `${BASE_IMAGE_URL}/ucsd.svg`,
    value: "UCSD",
    featured: false,
  },
  {
    name: "NYU",
    url: `${BASE_IMAGE_URL}/nyu.svg`,
    value: "NYU",
    featured: false,
  },
  {
    name: "UMich",
    url: `${BASE_IMAGE_URL}/umich.svg`,
    value: "UMich",
    featured: false,
  },
  {
    name: "Columbia",
    url: `${BASE_IMAGE_URL}/columbia.png`,
    value: "Columbia",
    featured: false,
  },
];

/**
 * findUniversityLogo - Find the logo whose value appears in a course source
 * @param source - The course source, e.g. "CMU University"
 * @returns The matching university logo, if any
 */
export const findUniversityLogo = (
  source?: string | null,
): UniversityLogo | undefined => {
  const normalized = source?.trim().toLowerCase();
  if (!normalized) return undefined;
  return universityLogos.find((university) =>
    normalized.includes(university.value.toLowerCase()),
  );
};
