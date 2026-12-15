import type { BlogPost, BlogSection, BlogVideo } from "./blog";
import { directoryLinksForPost } from "./blog-seo";

/**
 * Hero images, videos, related reading and sources for the original
 * (March to June 2026) blog posts, which were published as text only.
 *
 * Every image here already ships in public/blog/images. Every video is one
 * that its publisher (ADA, NIDCR, AAO, AAOMS, Australian Dental Association)
 * embeds on its own patient pages. Every external page was checked to load
 * on December 15, 2026.
 */

const MEDIA_UPDATED_DATE = "December 15, 2026";

type ImageKey =
  | "preventive"
  | "team"
  | "orthodontics"
  | "urgent"
  | "implants"
  | "treatment"
  | "seniors"
  | "cosmetic"
  | "pediatric"
  | "nationwide"
  | "consult"
  | "review";

const IMAGES: Record<ImageKey, { src: string; alt: string }> = {
  preventive: {
    src: "/blog/images/preventive-dental-cleaning-checkup-hero.webp",
    alt: "Dental team reviewing a preventive cleaning and checkup plan with a patient",
  },
  team: {
    src: "/blog/images/preventive-dental-cleaning-checkup-hero.webp",
    alt: "Dentist and dental assistant talking with a patient in a modern treatment room",
  },
  orthodontics: {
    src: "/blog/images/orthodontics-invisalign-braces-hero.webp",
    alt: "Orthodontist explaining clear aligners and braces options to a teen and parent",
  },
  urgent: {
    src: "/blog/images/urgent-dental-care-broken-tooth-hero.webp",
    alt: "Patient speaking with a dental team member about urgent dental care",
  },
  implants: {
    src: "/blog/images/dmv-dental-implants-hero.webp",
    alt: "Dentist explaining dental implant options with a model and tablet during a consultation",
  },
  treatment: {
    src: "/blog/images/dmv-dental-implants-hero.webp",
    alt: "Dentist using a tooth model and a tablet diagram to explain treatment options to a patient",
  },
  seniors: {
    src: "/blog/images/dmv-dental-implants-hero.webp",
    alt: "Dentist reviewing tooth replacement options with an older patient using a tooth model and tablet",
  },
  cosmetic: {
    src: "/blog/images/cosmetic-veneers-whitening-smile-hero.webp",
    alt: "Patient discussing veneers and smile goals with a cosmetic dentist",
  },
  pediatric: {
    src: "/blog/images/rockville-pediatric-dentist-hero.webp",
    alt: "Pediatric dentist greeting a child and parent in a welcoming dental office",
  },
  nationwide: {
    src: "/blog/images/nationwide-dental-directory-hero.webp",
    alt: "Patient comparing dentist profiles on a tablet using a nationwide dental directory",
  },
  consult: {
    src: "/blog/images/regional-mountain-west-dentist-hero.webp",
    alt: "Dentist explaining treatment options to a patient in a dental consultation room",
  },
  review: {
    src: "/blog/images/regional-texas-dentist-hero.webp",
    alt: "Dentist explaining care options to a patient in a modern dental office",
  },
};

type Source = { label: string; url: string };

const SOURCES = {
  adaVisit: {
    label: "MouthHealthy (American Dental Association), Questions about going to the dentist",
    url: "https://www.mouthhealthy.org/dental-care/questions-about-going-to-the-dentist",
  },
  mhBridges: { label: "MouthHealthy (American Dental Association), Bridges", url: "https://www.mouthhealthy.org/all-topics-a-z/bridges" },
  mhImplants: { label: "MouthHealthy (American Dental Association), Implants", url: "https://www.mouthhealthy.org/all-topics-a-z/implants" },
  mhCrowns: { label: "MouthHealthy (American Dental Association), Crowns", url: "https://www.mouthhealthy.org/all-topics-a-z/crowns" },
  mhRootCanals: { label: "MouthHealthy (American Dental Association), Root canals", url: "https://www.mouthhealthy.org/all-topics-a-z/root-canals" },
  mhDentures: { label: "MouthHealthy (American Dental Association), Dentures", url: "https://www.mouthhealthy.org/all-topics-a-z/dentures" },
  mhWhitening: { label: "MouthHealthy (American Dental Association), Teeth whitening", url: "https://www.mouthhealthy.org/all-topics-a-z/teeth-whitening" },
  mhSensitive: { label: "MouthHealthy (American Dental Association), Sensitive teeth", url: "https://www.mouthhealthy.org/all-topics-a-z/sensitive-teeth/" },
  mhEmergencies: { label: "MouthHealthy (American Dental Association), Dental emergencies", url: "https://www.mouthhealthy.org/all-topics-a-z/dental-emergencies" },
  mhToothbrushes: { label: "MouthHealthy (American Dental Association), Toothbrushes", url: "https://www.mouthhealthy.org/all-topics-a-z/toothbrushes" },
  mhBrushing: { label: "MouthHealthy (American Dental Association), Brushing your teeth", url: "https://www.mouthhealthy.org/all-topics-a-z/brushing-your-teeth" },
  mhFlossing: { label: "MouthHealthy (American Dental Association), Flossing", url: "https://www.mouthhealthy.org/en/all-topics-a-z/flossing" },
  mhBadBreath: { label: "MouthHealthy (American Dental Association), Bad breath", url: "https://www.mouthhealthy.org/all-topics-a-z/bad-breath" },
  mhOilPulling: { label: "MouthHealthy (American Dental Association), Oil pulling", url: "https://www.mouthhealthy.org/all-topics-a-z/oil-pulling" },
  mhXrays: { label: "MouthHealthy (American Dental Association), X-rays", url: "https://www.mouthhealthy.org/all-topics-a-z/x-rays" },
  mhGum: { label: "MouthHealthy (American Dental Association), Gum disease", url: "https://www.mouthhealthy.org/all-topics-a-z/gum-disease" },
  mhDecay: { label: "MouthHealthy (American Dental Association), Tooth decay", url: "https://www.mouthhealthy.org/all-topics-a-z/tooth-decay" },
  mhDiabetes: { label: "MouthHealthy (American Dental Association), Diabetes", url: "https://www.mouthhealthy.org/all-topics-a-z/diabetes" },
  mhOver60: {
    label: "MouthHealthy (American Dental Association), Healthy habits for adults over 60",
    url: "https://www.mouthhealthy.org/life-stages/adults/healthy-habits-adults-over-60",
  },
  cdcAdults: {
    label: "Centers for Disease Control and Prevention, Oral health tips for adults",
    url: "https://www.cdc.gov/oral-health/prevention/oral-health-tips-for-adults.html",
  },
  cdcChildren: {
    label: "Centers for Disease Control and Prevention, Oral health tips for children",
    url: "https://www.cdc.gov/oral-health/prevention/oral-health-tips-for-children.html",
  },
  cdcCavities: {
    label: "Centers for Disease Control and Prevention, Cavities (tooth decay)",
    url: "https://www.cdc.gov/oral-health/about/cavities-tooth-decay.html",
  },
  cdcFluoridation: {
    label: "Centers for Disease Control and Prevention, Community water fluoridation recommendations",
    url: "https://www.cdc.gov/fluoridation/about/community-water-fluoridation-recommendations.html",
  },
  nidcrGum: { label: "National Institute of Dental and Craniofacial Research, Gum disease", url: "https://www.nidcr.nih.gov/health-info/gum-disease" },
  nidcrDiabetes: { label: "National Institute of Dental and Craniofacial Research, Diabetes and oral health", url: "https://www.nidcr.nih.gov/health-info/diabetes" },
  nidcrTmd: { label: "National Institute of Dental and Craniofacial Research, TMD (TMJ disorders)", url: "https://www.nidcr.nih.gov/health-info/tmd" },
  aaeFaq: { label: "American Association of Endodontists, Root canal treatment FAQs", url: "https://www.aae.org/patients/root-canal-treatment/faqs/" },
  aaomsSimpleSurgical: {
    label: "American Association of Oral and Maxillofacial Surgeons, Simple vs. surgical extraction",
    url: "https://myoms.org/what-we-do/extractions-and-dentoalveolar-surgery/simple-vs-surgical-extraction/",
  },
  aaomsHealing: {
    label: "American Association of Oral and Maxillofacial Surgeons, Healing after wisdom tooth extractions",
    url: "https://myoms.org/what-we-do/wisdom-teeth-management/healing-after-wisdom-tooth-extractions/",
  },
  aaoBraces: { label: "American Association of Orthodontists, Braces", url: "https://aaoinfo.org/treatments/braces/" },
  aaoAligners: { label: "American Association of Orthodontists, Aligners", url: "https://aaoinfo.org/treatments/aligners/" },
  hrsaFind: { label: "Health Resources and Services Administration, How to find dental care", url: "https://www.hrsa.gov/oral-health/how-to-find-dental-care" },
  hrsaPregnancy: { label: "Health Resources and Services Administration, Oral health and pregnancy", url: "https://www.hrsa.gov/oral-health/pregnancy" },
  clevelandBruxism: { label: "Cleveland Clinic, Teeth grinding (bruxism)", url: "https://my.clevelandclinic.org/health/diseases/10955-teeth-grinding-bruxism" },
  clevelandDentophobia: { label: "Cleveland Clinic, Dentophobia (fear of dentists)", url: "https://my.clevelandclinic.org/health/diseases/22594-dentophobia-fear-of-dentists" },
  clevelandSedation: { label: "Cleveland Clinic, Sedation dentistry", url: "https://my.clevelandclinic.org/health/treatments/22275-sedation-dentistry" },
  clevelandOralCancer: { label: "Cleveland Clinic, Oral cancer", url: "https://my.clevelandclinic.org/health/diseases/11184-oral-cancer" },
  clevelandSRP: { label: "Cleveland Clinic, Tooth scaling and root planing", url: "https://my.clevelandclinic.org/health/treatments/23983-tooth-scaling-and-root-planing" },
  clevelandVeneers: { label: "Cleveland Clinic, Dental veneers", url: "https://my.clevelandclinic.org/health/treatments/23522-dental-veneers" },
  clevelandExtraction: { label: "Cleveland Clinic, Tooth extraction", url: "https://my.clevelandclinic.org/health/treatments/22120-tooth-extraction" },
  clevelandTmd: {
    label: "Cleveland Clinic, Temporomandibular disorders (TMD)",
    url: "https://my.clevelandclinic.org/health/diseases/15066-temporomandibular-disorders-tmd-overview",
  },
  clevelandCracked: { label: "Cleveland Clinic, Fractured (cracked) tooth", url: "https://my.clevelandclinic.org/health/diseases/21628-fractured-tooth-cracked-tooth" },
  nhlbiSleep: { label: "National Heart, Lung, and Blood Institute, Sleep apnea treatment", url: "https://www.nhlbi.nih.gov/health/sleep-apnea/treatment" },
  fdaAmalgam: {
    label: "U.S. Food and Drug Administration, Information for patients about dental amalgam fillings",
    url: "https://www.fda.gov/medical-devices/dental-amalgam-fillings/information-patients-about-dental-amalgam-fillings",
  },
  healthcareGov: { label: "HealthCare.gov, Dental coverage", url: "https://www.healthcare.gov/coverage/dental-coverage/" },
  aapdFaq: { label: "American Academy of Pediatric Dentistry, Parent FAQ", url: "https://www.aapd.org/resources/parent/faq/" },
  boardVA: { label: "Virginia Board of Dentistry", url: "https://www.dhp.virginia.gov/Boards/Dentistry/" },
  boardMD: { label: "Maryland State Board of Dental Examiners", url: "https://health.maryland.gov/dental/Pages/home.aspx" },
  boardDC: { label: "DC Health, Board of Dentistry licensing", url: "https://dchealth.dc.gov/service/board-dentistry-dentistry-licensing" },
} satisfies Record<string, Source>;

type SourceKey = keyof typeof SOURCES;

const VIDEOS = {
  brushing: {
    youtubeId: "xm9c5HAUBpY",
    title: "Video: how to brush your teeth",
    caption: "From the American Dental Association, which features it on its MouthHealthy brushing and toothbrush pages.",
  },
  flossing: {
    youtubeId: "HhdoPXNKNm4",
    title: "Video: how to floss your teeth",
    caption: "From the American Dental Association, which features it on its MouthHealthy flossing page.",
  },
  gumDisease: {
    youtubeId: "Jcd2sCgFhh4",
    title: "Video: preventing and treating gum disease",
    caption: "From the National Institute of Dental and Craniofacial Research, part of the National Institutes of Health.",
  },
  crowns: {
    youtubeId: "WLDn4AU9Dm8",
    title: "Video: what is a dental crown?",
    caption: "From the American Dental Association, which features it on its MouthHealthy crowns page.",
  },
  whitening: {
    youtubeId: "5VVtzd0guas",
    title: "Video: 5 things to know about getting a brighter smile",
    caption: "From the American Dental Association, which features it on its MouthHealthy teeth whitening page.",
  },
  decay: {
    youtubeId: "PkqMEunuM54",
    title: "Video: tooth decay",
    caption: "From the American Dental Association, which features it on its MouthHealthy tooth decay page.",
  },
  sensitivity: {
    youtubeId: "-VeqwXMQ2N0",
    title: "Video: sensitive teeth",
    caption: "From the American Dental Association, which features it on its MouthHealthy sensitive teeth page.",
  },
  braces: {
    youtubeId: "NprvD7ipuQg",
    title: "Video: the mechanics of braces",
    caption: "From the American Association of Orthodontists, which features it on its braces page.",
  },
  wisdomHealing: {
    youtubeId: "EHgF50CDOPs",
    title: "Video: healing after wisdom tooth removal",
    caption: "From the American Association of Oral and Maxillofacial Surgeons, which features it on its wisdom teeth healing page.",
  },
  replacingTeeth: {
    youtubeId: "NksNZX_bqEg",
    title: "Video: bridges and dentures",
    caption: "From the American Dental Association, which features it on its MouthHealthy bridges and dentures pages.",
  },
  knockedOut: {
    youtubeId: "QzaWoES7gKs",
    title: "Video: what to do if a tooth gets knocked out",
    caption: "From the Australian Dental Association, on YouTube.",
  },
} satisfies Record<string, BlogVideo>;

type TopicPlan = {
  image: ImageKey;
  video?: keyof typeof VIDEOS;
  related: string[];
  sources: SourceKey[];
};

/** Topic posts: image, optional video, related posts and sources. */
const TOPIC_PLANS: Record<string, TopicPlan> = {
  "how-often-should-you-see-a-dentist": {
    image: "preventive",
    related: ["dental-cleaning", "what-is-a-deep-cleaning-dental", "how-to-read-your-dental-xrays", "how-to-choose-a-dentist"],
    sources: ["adaVisit", "cdcAdults"],
  },
  "invisalign-vs-braces": {
    image: "orthodontics",
    video: "braces",
    related: ["types-of-braces-comparison", "invisalign-cost-and-process", "cost-of-braces-complete-guide"],
    sources: ["aaoBraces", "aaoAligners"],
  },
  "what-to-do-dental-emergency": {
    image: "urgent",
    video: "knockedOut",
    related: ["emergency-dentist-vs-er", "emergency-tooth-pain-at-night", "tooth-abscess-signs-treatment", "cracked-tooth-symptoms-treatment"],
    sources: ["mhEmergencies"],
  },
  "dental-implants-vs-dentures": {
    image: "implants",
    video: "replacingTeeth",
    related: ["cost-of-dental-implants-us", "dental-implant-recovery-timeline", "dental-bridges-explained", "implant-supported-dentures"],
    sources: ["mhImplants", "mhDentures"],
  },
  "what-is-a-root-canal": {
    image: "treatment",
    related: ["cost-of-root-canal", "dental-crowns-complete-guide", "tooth-abscess-signs-treatment"],
    sources: ["aaeFaq", "mhRootCanals"],
  },
  "teeth-whitening-professional-vs-home": {
    image: "cosmetic",
    video: "whitening",
    related: ["zoom-teeth-whitening-guide", "porcelain-veneers-complete-guide", "veneers-vs-bonding"],
    sources: ["mhWhitening"],
  },
  "dental-insurance-explained": {
    image: "nationwide",
    related: ["dentist-accepts-insurance-vs-in-network", "affordable-dentist-no-insurance", "does-medicare-cover-dental"],
    sources: ["healthcareGov", "hrsaFind"],
  },
  "wisdom-teeth-removal-guide": {
    image: "treatment",
    video: "wisdomHealing",
    related: ["wisdom-teeth-removal-cost", "tooth-extraction-what-to-expect", "tooth-extraction-cost-guide"],
    sources: ["aaomsHealing", "aaomsSimpleSurgical"],
  },
  "gum-disease-signs-treatment": {
    image: "preventive",
    video: "gumDisease",
    related: ["can-you-reverse-gum-disease", "what-is-a-deep-cleaning-dental", "dental-care-for-diabetics"],
    sources: ["nidcrGum", "mhGum"],
  },
  "affordable-dentist-no-insurance": {
    image: "nationwide",
    related: ["dental-insurance-explained", "dentist-accepts-insurance-vs-in-network", "does-medicare-cover-dental", "find-a-dentist-near-me"],
    sources: ["hrsaFind", "healthcareGov"],
  },
  "dental-anxiety-tips": {
    image: "team",
    related: ["how-to-choose-a-dentist", "types-of-dentists", "how-often-should-you-see-a-dentist"],
    sources: ["clevelandDentophobia", "clevelandSedation"],
  },
  "children-first-dental-visit": {
    image: "pediatric",
    related: ["first-dental-visit-age", "pediatric-dentist-near-me", "dental-sealants-guide", "how-to-choose-toothpaste"],
    sources: ["aapdFaq", "cdcChildren"],
  },
  "veneers-vs-bonding": {
    image: "cosmetic",
    related: ["porcelain-veneers-complete-guide", "veneers-vs-crowns", "teeth-whitening-professional-vs-home"],
    sources: ["clevelandVeneers"],
  },
  "cost-of-dental-implants-us": {
    image: "implants",
    related: ["dental-implants-vs-dentures", "dental-implant-recovery-timeline", "dental-implants-financing-options", "affordable-dentist-no-insurance"],
    sources: ["mhImplants"],
  },
  "dental-crowns-complete-guide": {
    image: "treatment",
    video: "crowns",
    related: ["dental-crown-cost-guide", "veneers-vs-crowns", "what-is-a-root-canal"],
    sources: ["mhCrowns"],
  },
  "tooth-extraction-what-to-expect": {
    image: "treatment",
    related: ["tooth-extraction-cost-guide", "wisdom-teeth-removal-guide", "dental-implants-vs-dentures"],
    sources: ["aaomsSimpleSurgical", "clevelandExtraction"],
  },
  "invisalign-cost-and-process": {
    image: "orthodontics",
    related: ["invisalign-vs-braces", "cost-of-braces-complete-guide", "clear-aligners-cost"],
    sources: ["aaoAligners"],
  },
  "teeth-grinding-bruxism": {
    image: "review",
    related: ["tmj-jaw-pain-treatment", "sleep-apnea-dental-treatment", "cracked-tooth-symptoms-treatment"],
    sources: ["clevelandBruxism", "clevelandCracked"],
  },
  "dental-sealants-guide": {
    image: "pediatric",
    related: ["children-first-dental-visit", "what-causes-cavities", "fluoride-treatment-adults"],
    sources: ["cdcChildren"],
  },
  "tmj-jaw-pain-treatment": {
    image: "consult",
    related: ["teeth-grinding-bruxism", "sleep-apnea-dental-treatment", "types-of-dentists"],
    sources: ["nidcrTmd", "clevelandTmd"],
  },
  "sleep-apnea-dental-treatment": {
    image: "consult",
    related: ["teeth-grinding-bruxism", "tmj-jaw-pain-treatment", "types-of-dentists"],
    sources: ["nhlbiSleep"],
  },
  "dental-bridges-explained": {
    image: "implants",
    video: "replacingTeeth",
    related: ["dental-implants-vs-dentures", "dental-crowns-complete-guide", "cost-of-dental-implants-us"],
    sources: ["mhBridges"],
  },
  "find-a-dentist-near-me": {
    image: "nationwide",
    related: ["how-to-choose-a-dentist", "verify-dentist-license-npi", "types-of-dentists", "dentist-accepts-insurance-vs-in-network"],
    sources: ["hrsaFind", "adaVisit"],
  },
  "emergency-dentist-near-me": {
    image: "urgent",
    related: ["emergency-dentist-vs-er", "what-to-do-dental-emergency", "emergency-tooth-pain-at-night"],
    sources: ["mhEmergencies"],
  },
  "what-causes-cavities": {
    image: "preventive",
    video: "decay",
    related: ["fluoride-treatment-adults", "how-to-choose-toothpaste", "dental-sealants-guide"],
    sources: ["cdcCavities", "mhDecay"],
  },
  "can-you-reverse-gum-disease": {
    image: "team",
    video: "gumDisease",
    related: ["gum-disease-signs-treatment", "what-is-a-deep-cleaning-dental", "waterpik-vs-flossing"],
    sources: ["nidcrGum", "clevelandSRP"],
  },
  "tooth-extraction-cost-guide": {
    image: "treatment",
    related: ["tooth-extraction-what-to-expect", "wisdom-teeth-removal-cost", "affordable-dentist-no-insurance"],
    sources: ["aaomsSimpleSurgical", "clevelandExtraction"],
  },
  "oral-cancer-early-signs": {
    image: "preventive",
    related: ["how-often-should-you-see-a-dentist", "seniors-dental-care-guide", "dental-exam"],
    sources: ["clevelandOralCancer"],
  },
  "electric-vs-manual-toothbrush": {
    image: "preventive",
    video: "brushing",
    related: ["waterpik-vs-flossing", "how-to-choose-toothpaste", "bad-breath-causes-and-treatment"],
    sources: ["mhToothbrushes", "mhBrushing"],
  },
  "waterpik-vs-flossing": {
    image: "team",
    video: "flossing",
    related: ["electric-vs-manual-toothbrush", "gum-disease-signs-treatment", "can-you-reverse-gum-disease"],
    sources: ["mhFlossing"],
  },
  "zoom-teeth-whitening-guide": {
    image: "cosmetic",
    video: "whitening",
    related: ["teeth-whitening-professional-vs-home", "tooth-sensitivity-complete-guide", "veneers-vs-bonding"],
    sources: ["mhWhitening"],
  },
  "types-of-braces-comparison": {
    image: "orthodontics",
    video: "braces",
    related: ["invisalign-vs-braces", "cost-of-braces-complete-guide", "braces-for-adults-near-me"],
    sources: ["aaoBraces", "aaoAligners"],
  },
  "oil-pulling-dental-truth": {
    image: "team",
    related: ["electric-vs-manual-toothbrush", "bad-breath-causes-and-treatment", "gum-disease-signs-treatment"],
    sources: ["mhOilPulling"],
  },
  "how-to-choose-toothpaste": {
    image: "preventive",
    related: ["fluoride-treatment-adults", "tooth-sensitivity-complete-guide", "what-causes-cavities"],
    sources: ["mhBrushing", "cdcAdults"],
  },
  "veneers-vs-crowns": {
    image: "cosmetic",
    related: ["dental-crowns-complete-guide", "porcelain-veneers-complete-guide", "veneers-vs-bonding"],
    sources: ["clevelandVeneers", "mhCrowns"],
  },
  "cost-of-root-canal": {
    image: "treatment",
    related: ["what-is-a-root-canal", "dental-crown-cost-guide", "affordable-dentist-no-insurance"],
    sources: ["aaeFaq", "mhRootCanals"],
  },
  "dental-implant-recovery-timeline": {
    image: "implants",
    related: ["cost-of-dental-implants-us", "dental-implants-vs-dentures", "bone-grafting-for-implants"],
    sources: ["mhImplants"],
  },
  "composite-vs-amalgam-fillings": {
    image: "treatment",
    related: ["how-long-does-a-filling-take", "what-causes-cavities", "dental-crowns-complete-guide"],
    sources: ["fdaAmalgam", "mhDecay"],
  },
  "dental-crown-cost-guide": {
    image: "treatment",
    video: "crowns",
    related: ["dental-crowns-complete-guide", "veneers-vs-crowns", "cost-of-root-canal"],
    sources: ["mhCrowns"],
  },
  "what-is-a-deep-cleaning-dental": {
    image: "preventive",
    related: ["gum-disease-signs-treatment", "can-you-reverse-gum-disease", "how-often-should-you-see-a-dentist"],
    sources: ["clevelandSRP", "nidcrGum"],
  },
  "wisdom-teeth-removal-cost": {
    image: "treatment",
    related: ["wisdom-teeth-removal-guide", "tooth-extraction-cost-guide", "affordable-dentist-no-insurance"],
    sources: ["aaomsSimpleSurgical", "aaomsHealing"],
  },
  "dental-bonding-vs-veneers": {
    image: "cosmetic",
    related: ["veneers-vs-bonding", "porcelain-veneers-complete-guide", "teeth-bonding"],
    sources: ["clevelandVeneers"],
  },
  "emergency-tooth-pain-at-night": {
    image: "urgent",
    related: ["emergency-dentist-near-me", "tooth-abscess-signs-treatment", "emergency-dentist-vs-er"],
    sources: ["mhEmergencies"],
  },
  "cost-of-braces-complete-guide": {
    image: "orthodontics",
    related: ["types-of-braces-comparison", "invisalign-cost-and-process", "braces-for-adults-near-me"],
    sources: ["aaoBraces"],
  },
  "tooth-sensitivity-complete-guide": {
    image: "team",
    video: "sensitivity",
    related: ["how-to-choose-toothpaste", "teeth-grinding-bruxism", "gum-disease-signs-treatment"],
    sources: ["mhSensitive"],
  },
  "bad-breath-causes-and-treatment": {
    image: "preventive",
    related: ["gum-disease-signs-treatment", "oil-pulling-dental-truth", "waterpik-vs-flossing"],
    sources: ["mhBadBreath"],
  },
  "dental-care-for-diabetics": {
    image: "team",
    related: ["gum-disease-signs-treatment", "can-you-reverse-gum-disease", "dental-implants-vs-dentures"],
    sources: ["nidcrDiabetes", "mhDiabetes"],
  },
  "how-long-does-a-filling-take": {
    image: "treatment",
    related: ["composite-vs-amalgam-fillings", "what-causes-cavities", "tooth-sensitivity-complete-guide"],
    sources: ["mhDecay", "fdaAmalgam"],
  },
  "dental-care-during-pregnancy": {
    image: "preventive",
    related: ["gum-disease-signs-treatment", "children-first-dental-visit", "how-often-should-you-see-a-dentist"],
    sources: ["hrsaPregnancy"],
  },
  "seniors-dental-care-guide": {
    image: "seniors",
    related: ["dental-implants-vs-dentures", "does-medicare-cover-dental", "oral-cancer-early-signs"],
    sources: ["mhOver60"],
  },
  "porcelain-veneers-complete-guide": {
    image: "cosmetic",
    related: ["veneers-vs-bonding", "veneers-vs-crowns", "teeth-whitening-professional-vs-home"],
    sources: ["clevelandVeneers"],
  },
  "fluoride-treatment-adults": {
    image: "team",
    related: ["how-to-choose-toothpaste", "what-causes-cavities", "dental-sealants-guide"],
    sources: ["cdcFluoridation", "cdcAdults"],
  },
  "how-to-read-your-dental-xrays": {
    image: "preventive",
    related: ["how-often-should-you-see-a-dentist", "what-causes-cavities", "dental-exam"],
    sources: ["mhXrays"],
  },
};

/* ---------------------------------------------------------------- */
/* Local guides                                                       */
/* ---------------------------------------------------------------- */

type Region =
  | "dmv"
  | "nyc"
  | "northeast"
  | "midwest"
  | "southeast"
  | "texas"
  | "southwest"
  | "mountain"
  | "pacific"
  | "socal";

const REGION_IMAGES: Record<Region, { src: string; alt: string }> = {
  dmv: {
    src: "/blog/images/regional-dmv-neighborhood-dentist-hero.webp",
    alt: "Patients comparing dental providers in a modern DMV area dental office",
  },
  nyc: {
    src: "/blog/images/regional-nyc-dentist-hero.webp",
    alt: "Patient comparing New York City dentist options in a modern dental office",
  },
  northeast: {
    src: "/blog/images/regional-nyc-dentist-hero.webp",
    alt: "Patient comparing dentist options in a modern dental office",
  },
  midwest: {
    src: "/blog/images/regional-chicago-midwest-dentist-hero.webp",
    alt: "Family discussing dental care options in a modern Midwest dental office",
  },
  southeast: {
    src: "/blog/images/regional-florida-southeast-dentist-hero.webp",
    alt: "Family reviewing dental care options in a bright Southeast dental office",
  },
  texas: {
    src: "/blog/images/regional-texas-dentist-hero.webp",
    alt: "Dentist explaining treatment options to a patient in a modern Texas dental office",
  },
  southwest: {
    src: "/blog/images/regional-texas-dentist-hero.webp",
    alt: "Dentist explaining care options to a patient in a modern dental office",
  },
  mountain: {
    src: "/blog/images/regional-mountain-west-dentist-hero.webp",
    alt: "Dentist explaining treatment options in a Mountain West dental consultation room",
  },
  pacific: {
    src: "/blog/images/regional-pacific-northwest-dentist-hero.webp",
    alt: "Patient and dentist reviewing care options in a Pacific Northwest dental office",
  },
  socal: {
    src: "/blog/images/regional-southern-california-dentist-hero.webp",
    alt: "Patient reviewing Southern California dental care options in a modern dental office",
  },
};

const STATE_REGION: Record<string, Region> = {
  "district-of-columbia": "dmv",
  maryland: "dmv",
  virginia: "dmv",
  "new-york": "nyc",
  pennsylvania: "northeast",
  massachusetts: "northeast",
  connecticut: "northeast",
  illinois: "midwest",
  michigan: "midwest",
  ohio: "midwest",
  wisconsin: "midwest",
  minnesota: "midwest",
  missouri: "midwest",
  indiana: "midwest",
  nebraska: "midwest",
  kentucky: "southeast",
  florida: "southeast",
  georgia: "southeast",
  "north-carolina": "southeast",
  tennessee: "southeast",
  alabama: "southeast",
  louisiana: "southeast",
  arkansas: "southeast",
  texas: "texas",
  oklahoma: "southwest",
  arizona: "mountain",
  nevada: "mountain",
  utah: "mountain",
  colorado: "mountain",
  "new-mexico": "mountain",
  washington: "pacific",
  oregon: "pacific",
};

/** City-level exceptions, matching the images the newer city guides use. */
const CITY_REGION: Record<string, Region> = {
  "/dentists/california/san-francisco": "pacific",
  "/dentists/california/sacramento": "pacific",
  "/dentists/new-york/buffalo": "northeast",
  // Richmond is in Virginia but not in the DC metro area.
  "/dentists/virginia/richmond": "northeast",
};

/** Posts whose slug does not resolve to a directory page on its own. */
const LOCAL_DIRECTORY_OVERRIDES: Record<string, { href: string; label: string }[]> = {
  "dentists-northern-virginia": [{ href: "/dentists/virginia", label: "All dentists in Virginia" }],
  "dental-care-maryland": [{ href: "/dentists/maryland", label: "All dentists in Maryland" }],
};

const STATE_BOARD: Record<string, SourceKey> = {
  "district-of-columbia": "boardDC",
  maryland: "boardMD",
  virginia: "boardVA",
};

function stateSlugFromHref(href: string): string | undefined {
  const m = href.match(/^\/dentists\/([a-z-]+)/);
  return m?.[1];
}

function sectionText(post: BlogPost): string {
  return post.content.map((s) => `${s.heading ?? ""}\n${s.body}`).join("\n").toLowerCase();
}

function localPlan(post: BlogPost) {
  const directory = LOCAL_DIRECTORY_OVERRIDES[post.slug] ?? directoryLinksForPost(post.slug);
  const stateSlug = directory.map((l) => stateSlugFromHref(l.href)).find(Boolean) ?? "";
  const cityHref = directory.find((l) => l.href.split("/").length === 4)?.href;
  const region: Region = (cityHref && CITY_REGION[cityHref]) || STATE_REGION[stateSlug] || "socal";
  const image = REGION_IMAGES[stateSlug === "california" && !(cityHref && CITY_REGION[cityHref]) ? "socal" : region];

  const text = sectionText(post);
  const isDmv = region === "dmv";
  const related: string[] = ["how-to-choose-a-dentist"];
  if (/emergenc|after-hours|urgent/.test(text)) related.push("emergency-dentist-vs-er");
  if (/medicaid|insurance|ppo|dental plan/.test(text)) related.push("dentist-accepts-insurance-vs-in-network");
  related.push("verify-dentist-license-npi");
  if (/pediatric|children|kids/.test(text)) related.push("children-first-dental-visit");
  if (related.length < 5) related.push("affordable-dentist-no-insurance");

  const directoryLinks = [...directory];
  if (isDmv) directoryLinks.push({ href: "/dmv-dentists", label: "Dentists across DC, Maryland and Virginia" });
  if (!directoryLinks.some((l) => l.href === "/dentists-by-state")) {
    directoryLinks.push({ href: "/dentists-by-state", label: "Browse dentists by state" });
  }

  const sources: SourceKey[] = [];
  if (STATE_BOARD[stateSlug]) sources.push(STATE_BOARD[stateSlug]);
  sources.push("hrsaFind", "adaVisit");
  if (/insurance|medicaid/.test(text)) sources.push("healthcareGov");

  return { image, directoryLinks, related: related.slice(0, 4), sources };
}

/* ---------------------------------------------------------------- */

function linkList(items: { href: string; label: string }[]): string {
  return items.map((i) => `- [${i.label}](${i.href})`).join("\n");
}

function sourceList(keys: SourceKey[]): string {
  return [...new Set(keys)].map((k) => `- [${SOURCES[k].label}](${SOURCES[k].url})`).join("\n");
}

/**
 * Adds a hero image, a checked video where one fits, a related-reading list
 * and a sources list to each original post. Posts that already carry an
 * image are returned unchanged.
 */
export function withLegacyBlogMedia(posts: BlogPost[], allPosts: BlogPost[]): BlogPost[] {
  const titles = new Map(allPosts.map((p) => [p.slug, p.title]));
  const titleFor = (slug: string): string => {
    const title = titles.get(slug);
    if (!title) throw new Error(`legacy-blog-media: unknown related post "${slug}"`);
    return title;
  };

  return posts.map((post) => {
    if (post.image) return post;

    const topic = TOPIC_PLANS[post.slug];
    const isLocal = post.category === "Local Dental Guides";
    if (!topic && !isLocal) return post;

    const extra: BlogSection[] = [];
    let image: { src: string; alt: string };
    let video: BlogVideo | undefined;

    if (topic) {
      image = IMAGES[topic.image];
      video = topic.video ? VIDEOS[topic.video] : undefined;
      extra.push({
        heading: "Related guides",
        body: linkList([
          ...topic.related.map((slug) => ({ href: `/blog/${slug}`, label: titleFor(slug) })),
          { href: "/dentists-by-state", label: "Find a dentist in your state" },
        ]),
      });
      extra.push({ heading: "Sources", body: sourceList(topic.sources) });
    } else {
      const plan = localPlan(post);
      image = plan.image;
      extra.push({
        heading: "Find a dentist and keep reading",
        body: linkList([
          ...plan.directoryLinks,
          ...plan.related.map((slug) => ({ href: `/blog/${slug}`, label: titleFor(slug) })),
        ]),
      });
      extra.push({ heading: "Sources", body: sourceList(plan.sources) });
    }

    return {
      ...post,
      updatedDate: post.updatedDate ?? MEDIA_UPDATED_DATE,
      image: image.src,
      imageAlt: image.alt,
      ...(video ? { video } : {}),
      content: [...post.content, ...extra],
    };
  });
}

/** Exposed for tests. */
export const LEGACY_TOPIC_SLUGS = Object.keys(TOPIC_PLANS);
