// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "bcp-flood-pros-allison-harris",
  displayName: "FIX Restoration",
  shortName: "FIX Restoration",
  legalName: "FIX Restoration",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "FIX Restoration - 24/7 Emergency Plumbing, Water & Fire Damage Restoration",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "FIX Water Damage Restoration & Emergency Plumbing",
  domain: "fixofutah.com",
  canonicalUrl: "https://fixofutah.com",
  phone: "(801) 930-9750",
  phoneRaw: "+18019309750",
  hideMobileHeaderCall: false,
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(385) 480-0281",
  trackingPhoneRaw: "+13854800281",
  email: "scott.noland@gofloodpros.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2012",
  primaryCity: "American Fork",
  primaryState: "UT",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "American Fork",
  addressState: "UT",
  streetAddress: "250 W Main St",
  postalCode: "84003",
  lat: "40.3768064",
  lng: "-111.7959146",
  placeId: "",
  googleCid: "",
  imagesBase: "https://images.fixofutah.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-DQ4HX6L9N9",
  clarityProjectId: "zkt1hl0ibm",
  logoUrl: "/images/logo.webp",
  licenseNumbers: [] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: [] as string[],
  trustBadges: ["Licensed & Insured", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/gbp-AF1QipO5ZD2D5P7fVZt3AGuYr5rqaRDs3MGuMUHe3wnY.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/gbp-AF1QipNwb1wTT1dZJO4Suay9NrKc3ycp-NepYF9cJSP7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/gbp-AF1QipO4LPR-oGweuC-skDlCSO7Pas4ldSryesU_yh86.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/r1795455413_gbp-AF1QipPcpvVELVoLy8DFhcf-3uMH54PJ4QgU0eSze26z.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/gbp-AF1QipM5lklzNJMUsiyRgEx0PNDTajuPqrABIm23JMr2.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/r1796227726_gbp-AF1QipPXC3jkbzpECprAFtb7koNn06jU8OA8jl_FptS8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/r1796059145_gbp-AF1QipOj9J60T87UrTW_ZsyHPXupVYQL-tpvUar4qckt.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/r1796664567_gbp-AF1QipN1is8uDKJfwet004pIlznu4kik45LvWZtrNA3Q.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/r1796832379_gbp-AF1QipP5-8TjO9aBhWa7uAn0l7WjBgQRETegK4ypCtz8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/r1795622772_gbp-AF1QipNHA6Y7U31wv4mZygCH8hSIwBnAL7PZUyp1u96-.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788897552262/job-photos/posted/gbp-AF1QipN668ftYi_MQ5r9atykNeGIQgf3Nd_Px1GWWFW0.jpg"] as string[],
  sameAsUrls: ["https://maps.google.com/maps?cid=17807975968942681996", "https://www.houzz.com/professionals/environmental-services-and-restoration/fix-restoration-pfvwus-pf~919903784", "https://homeguide.com/ut/lehi/water-damage-restoration/fix-restoration---24-7-emergency-plumbing--water---fire-damage-restoration-9-s1FcK2T", "https://www.manta.com/c/m1hl3tp/fix-restoration"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "12280283-5501", "state": "UT", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "number": "70018892", "authority": "IICRC", "holder": "company"}, {"name": "IICRC AMRT (Mold)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "AMRT"}, {"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "IICRC FSRT (Fire & Smoke)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "FSRT"}, {"name": "IICRC ASD (Structural Drying)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "ASD"}, {"name": "EPA Lead-Safe Certified", "kind": "certification", "authority": "U.S. EPA", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in UT (#12280283-5501)"}, {"text": "IICRC-certified technicians (AMRT, WRT, FSRT, ASD)"}, {"text": "IICRC Certified Firm (#70018892)"}, {"text": "EPA Lead-Safe Certified"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.9",
  gbpReviewCount: "557",
  gbpReviews: [
    { author: "Elizabeth", rating: 5, text: "They were very kind and helpful. I would work with them again if needed!", when: "December 2026" },
    { author: "Samantha", rating: 5, text: "This is the best company ever! They were detail oriented and helped so much.", when: "December 2026" },
    { author: "Nick", rating: 5, text: "FIX RESTORATION Assisted with The management and restoration resulting from water damage due to plumbing failure in my home’s basement. Everything that was required from providing estimates and providing technical information to facilitate my insurance claim to mitigating water damage as soon as…", when: "November 2026" },
    { author: "Fredfullmer@Yahoo.Com", rating: 5, text: "We were grateful for the wonderful job that was done on my mother’s shower.", when: "November 2026" },
    { author: "Jennifer", rating: 5, text: "Prompt response and gave all details up front before doing the work.", when: "November 2026" },
    { author: "Kimberly", rating: 5, text: "Very knowledgeable, easy to work with, and overall great experience!", when: "November 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in American Fork, UT.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "FIX Restoration serves American Fork and the surrounding UT area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
