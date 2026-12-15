import type { BlogPost } from "./blog";

// SEO/GEO/AEO batch 3 (December 15, 2026). Editorial Team byline; bodies use
// the safe Markdown subset in src/lib/blog-content.ts. Each article opens with
// a direct answer, uses question-style headings and ends with its sources.
// Heroes reuse existing site images; no video was added because none could
// be opened and confirmed for these topics.
export const seoBatch3BlogPosts: BlogPost[] = [
  {
    slug: "does-medicare-cover-dental",
    title: "Does Medicare Cover Dental? What It Pays For and What It Doesn't",
    seoTitle: "Does Medicare Cover Dental? What It Pays For",
    description:
      "Original Medicare doesn't cover routine dental care like cleanings, fillings or dentures. See the exceptions, Medicare Advantage dental and other ways to pay.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 15, 2026",
    readTime: "6 min read",
    category: "Patient Guides",
    excerpt:
      "Original Medicare skips routine dental care, with narrow exceptions tied to medical treatment. Most Medicare Advantage plans add some dental benefits, with limits.",
    image: "/blog/images/hero-02-dentist-insurance-in-network.webp",
    imageAlt: "Patient on the phone holding a coverage card in a dental office waiting room",
    imageCaption: "Before you book, call your plan and ask what dental care it covers and which dentists are in its network.",
    faqs: [
      {
        question: "Does Medicare pay for dental cleanings?",
        answer:
          "No. Original Medicare (Part A and Part B) does not cover routine dental services such as cleanings, fillings or tooth extractions. Many Medicare Advantage plans include preventive dental care such as cleanings.",
      },
      {
        question: "Does Medicare cover dentures or dental implants?",
        answer:
          "Original Medicare does not cover dentures or implants. Some Medicare Advantage plans and separate dental plans cover part of the cost, usually up to an annual dollar limit.",
      },
      {
        question: "Will Medicare pay for a tooth extraction before surgery or cancer treatment?",
        answer:
          "It can. Medicare may pay for dental exams and treatment of mouth infections when they are needed before certain covered treatments, such as an organ transplant, a heart valve replacement, some cancer treatments or dialysis.",
      },
      {
        question: "How do I know if my Medicare Advantage plan covers dental?",
        answer:
          "Check your plan's Evidence of Coverage or call the number on your member card. Ask which services are covered, the yearly dollar limit, and whether you must use dentists in the plan's network.",
      },
    ],
    content: [
      {
        body: "No, Original Medicare (Part A and Part B) does not cover most dental care. It does not pay for routine cleanings, fillings, tooth extractions, dentures or implants, so you pay those costs yourself ([Medicare.gov](https://www.medicare.gov/coverage/dental-services)). The exceptions are narrow: dental care that is tied to a covered medical treatment, such as an exam and infection treatment before a heart valve replacement or an organ transplant.\n\nMost people get dental benefits another way, usually through a Medicare Advantage plan or a separate dental plan. This guide explains what each option covers. It is general information, not insurance advice.",
      },
      {
        heading: "What dental care does Original Medicare cover?",
        body: "Medicare may pay for dental services that are closely linked to the success of a covered medical treatment. CMS lists examples, including ([CMS](https://www.cms.gov/medicare/coverage/dental); [Medicare.gov](https://www.medicare.gov/coverage/dental-services)):\n\n- Dental exams and treatment of mouth infections **before an organ, bone marrow or stem cell transplant**\n- The same care **before a heart valve replacement**\n- Care before and during **certain cancer treatments**, including chemotherapy, and treatment of complications from head and neck cancer treatment\n- Exams and infection treatment **before and during dialysis** for end-stage kidney disease\n- **Stabilizing teeth to treat a broken jaw**\n- Some dental care you get as a **hospital inpatient** because of an underlying medical condition\n\nWhen Part B covers one of these services, you generally pay 20% of the Medicare-approved amount after your deductible ([Medicare.gov](https://www.medicare.gov/coverage/dental-services)). Ask your doctor and dentist to confirm that your care qualifies before treatment starts.",
      },
      {
        heading: "What does Medicare not cover?",
        body: "| Usually not covered by Original Medicare | Where coverage may come from |\n|---|---|\n| Checkups and cleanings | Medicare Advantage, a dental plan |\n| Fillings | Medicare Advantage, a dental plan |\n| Tooth extractions (routine) | Medicare Advantage, a dental plan |\n| Dentures | Some Medicare Advantage or dental plans, often with limits |\n| Dental implants | Some plans, often with dollar limits |\n\nIf you have Original Medicare only, plan for routine dental care as an out-of-pocket cost. Our guide to [affordable dental care without insurance](/blog/affordable-dentist-no-insurance) covers dental schools, community clinics and payment plans.",
      },
      {
        heading: "Does Medicare Advantage cover dental?",
        body: "Usually some, yes. KFF reports that in 2026 about 98% of people in individual Medicare Advantage plans are in a plan that offers some dental benefits ([KFF](https://www.kff.org/medicare/medicare-advantage-premiums-out-of-pocket-limits-supplemental-benefits-and-prior-authorization/)).\n\nThe catch is in the details. KFF notes that some plans cover only preventive care such as cleanings, while others cover more. Many plans limit how many services you can get each year, put an annual dollar cap on what they pay, and require you to use dentists in the plan's network. So a plan that \"includes dental\" may still leave you paying most of the cost of a crown or dentures.",
      },
      {
        heading: "What should I ask my plan before I book dental work?",
        body: "Call the number on your member card and ask:\n\n1. **Which dental services are covered?** Preventive only, or fillings, extractions, crowns and dentures too?\n2. **What is the yearly dollar limit,** and how much of it have I used this year?\n3. **Do I have to use an in-network dentist?** See [what \"accepts my insurance\" really means](/blog/dentist-accepts-insurance-vs-in-network).\n4. **Is there a waiting period** or a prior approval step for major work?\n5. **What will I pay for this exact procedure?** Ask the dental office for a written estimate with the procedure codes, then check it with the plan.",
      },
      {
        heading: "What are other ways to pay for dental care on Medicare?",
        body: "- **A separate dental insurance plan.** Check the waiting periods and yearly maximum before you buy.\n- **Medicaid,** if you qualify for both Medicare and Medicaid. Adult dental benefits vary by state, so check with your state Medicaid office.\n- **Dental school clinics and community health centers,** which often charge less.\n- **A payment plan from the dental office.** Ask for the full price and the terms in writing.\n\nFor what to expect as you get older, read our [dental care guide for seniors](/blog/seniors-dental-care-guide), and see [how dental insurance works](/blog/dental-insurance-explained).",
      },
      {
        heading: "Find a dentist who takes your plan",
        body: "Once you know what your plan covers, [search for a dentist near you](/dentists) or [browse dentists by state](/dentists-by-state), then call the office to confirm they are in your plan's network before you book.",
      },
      {
        heading: "Sources",
        body: "- [Medicare.gov, Dental services](https://www.medicare.gov/coverage/dental-services)\n- [Centers for Medicare & Medicaid Services, Medicare dental coverage](https://www.cms.gov/medicare/coverage/dental)\n- [KFF, Medicare Advantage in 2026: premiums, out-of-pocket limits, supplemental benefits and prior authorization](https://www.kff.org/medicare/medicare-advantage-premiums-out-of-pocket-limits-supplemental-benefits-and-prior-authorization/)",
      },
    ],
  },
  {
    slug: "tooth-abscess-signs-treatment",
    title: "Tooth Abscess: Signs, Treatment and When It's an Emergency",
    description:
      "A tooth abscess is an infection that won't go away on its own. Learn the signs, how dentists treat it, and when swelling or fever means going to the ER.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 15, 2026",
    readTime: "6 min read",
    category: "Emergency Care",
    excerpt:
      "An abscessed tooth needs a dentist, not just antibiotics. Fever, facial swelling or trouble swallowing means the ER.",
    image: "/blog/images/urgent-dental-care-broken-tooth-hero.webp",
    imageAlt: "Patient holding her cheek in pain while talking with dental office staff",
    imageCaption: "Throbbing pain, a pimple on the gum or swelling are reasons to call a dentist the same day.",
    faqs: [
      {
        question: "Can a tooth abscess go away on its own?",
        answer:
          "No. Cleveland Clinic says a tooth abscess won't go away on its own. The pain may fade if the nerve dies, but the infection keeps spreading until a dentist treats the source.",
      },
      {
        question: "Will antibiotics cure a tooth abscess?",
        answer:
          "Not by themselves. Antibiotics can help control the infection, but the source still has to be treated, usually by draining the abscess, a root canal or removing the tooth.",
      },
      {
        question: "Is a tooth abscess an emergency?",
        answer:
          "It needs prompt dental care. Go to the emergency room if you also have a fever, facial swelling, trouble swallowing, a racing heart or confusion. Call 911 if you have trouble breathing.",
      },
      {
        question: "What can I do for the pain until I see a dentist?",
        answer:
          "Warm salt-water rinses and over-the-counter pain relievers can ease pain while you wait. Do not put aspirin directly on the tooth or gum, because it can irritate the tissue.",
      },
    ],
    content: [
      {
        body: "A tooth abscess is a pocket of pus caused by a bacterial infection in or around a tooth, and it needs a dentist to treat it, because it will not go away on its own ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/10943-abscessed-tooth)). The usual signs are a severe, throbbing toothache, swollen gums or a pimple-like bump on the gum, and sometimes fever. **Go to the ER if you have a fever, facial swelling or trouble swallowing, and call 911 if you have trouble breathing.**\n\nThis article is general information, not medical advice.",
      },
      {
        heading: "What are the signs of a tooth abscess?",
        body: "Cleveland Clinic and MedlinePlus list these common signs ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/10943-abscessed-tooth); [MedlinePlus](https://medlineplus.gov/ency/article/001060.htm)):\n\n- Severe tooth pain that may throb or shoot into the ear, jaw or neck\n- Pain when chewing, or sensitivity to hot and cold\n- Red, swollen gums, or a pimple-like bump on the gum that may drain\n- A bitter taste or bad breath\n- A loose tooth\n- Swollen glands in the neck, or swelling in the jaw or face\n- Fever",
      },
      {
        heading: "What causes a tooth abscess?",
        body: "Anything that lets bacteria into a tooth or the tissue around it can lead to an abscess. Common causes include deep cavities, cracked or chipped teeth, gum disease and injuries to a tooth ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/10943-abscessed-tooth)).\n\nThere are three main types: an abscess at the tip of the root (periapical), one in the gum and bone that support the tooth (periodontal), and one in the gum only (gingival). Learn more about [what causes cavities](/blog/what-causes-cavities) and the [signs of gum disease](/blog/gum-disease-signs-treatment).",
      },
      {
        heading: "When is a tooth abscess an emergency?",
        body: "Cleveland Clinic advises going to the nearest emergency room if you have an abscess along with ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/10943-abscessed-tooth)):\n\n- A fever of 100.4°F (38°C) or higher\n- Facial swelling\n- Trouble swallowing\n- A racing heart\n- Confusion\n\nMedlinePlus calls swelling of the upper or lower jaw a very serious sign ([MedlinePlus](https://medlineplus.gov/ency/article/001060.htm)). Without those signs, call a dentist the same day. Our guide to [choosing between an emergency dentist and the ER](/blog/emergency-dentist-vs-er) explains the difference.",
      },
      {
        heading: "How do dentists treat a tooth abscess?",
        body: "The goal is to clear the infection and stop it from spreading. Depending on the tooth, a dentist may ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/10943-abscessed-tooth); [MedlinePlus](https://medlineplus.gov/ency/article/001060.htm)):\n\n1. **Drain the abscess** through a small cut in the gum.\n2. **Do a root canal** to remove the infected pulp and save the tooth. See [what a root canal involves](/blog/what-is-a-root-canal).\n3. **Remove the tooth** if it cannot be saved. See [what to expect from an extraction](/blog/tooth-extraction-what-to-expect).\n4. **Prescribe antibiotics** to help control the infection. Antibiotics alone do not remove the source.\n\nComplex root canals are often done by an endodontist. You can [find an endodontist near you](/dentists?specialty=Endodontics).",
      },
      {
        heading: "What can I do at home until I see a dentist?",
        body: "There is no home remedy that cures an abscess, but you can ease the pain while you wait ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/10943-abscessed-tooth); [MedlinePlus](https://medlineplus.gov/ency/article/001060.htm)):\n\n- Rinse with warm salt water.\n- Take an over-the-counter pain reliever, following the label.\n- Do not put aspirin directly on the tooth or gum.\n\nIf the pain fades suddenly, still keep your appointment. The infection can keep spreading even when it hurts less. If pain is keeping you up, read [what to do about tooth pain at night](/blog/emergency-tooth-pain-at-night).",
      },
      {
        heading: "How can I prevent a tooth abscess?",
        body: "Treat cavities early and have any broken or chipped tooth checked right away ([MedlinePlus](https://medlineplus.gov/ency/article/001060.htm)). Regular checkups help a dentist find decay before it reaches the nerve. Need a dentist? [Search dentists near you](/dentists).",
      },
      {
        heading: "Sources",
        body: "- [Cleveland Clinic, Tooth abscess](https://my.clevelandclinic.org/health/diseases/10943-abscessed-tooth)\n- [MedlinePlus (U.S. National Library of Medicine), Tooth abscess](https://medlineplus.gov/ency/article/001060.htm)",
      },
    ],
  },
  {
    slug: "cracked-tooth-symptoms-treatment",
    title: "Cracked Tooth: Symptoms, Types and How Dentists Fix It",
    description:
      "Pain when you bite down or release? You may have a cracked tooth. Learn the five types of cracks, how they're treated, and why a crack won't heal on its own.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 15, 2026",
    readTime: "6 min read",
    category: "Dental Conditions",
    excerpt:
      "A cracked tooth won't heal, but early treatment often saves it. Here's how to spot one and what your dentist may recommend.",
    image: "/blog/images/dmv-dental-implants-hero.webp",
    imageAlt: "Dentist using a tooth model and a tablet diagram to explain treatment options to a patient",
    imageCaption: "Cracks can be hard to see, so dentists use bite tests, dye, light and X-rays to find them.",
    faqs: [
      {
        question: "Can a cracked tooth heal on its own?",
        answer:
          "No. Unlike a broken bone, a crack in a tooth does not heal. Early treatment gives the best chance of saving the tooth.",
      },
      {
        question: "Is a cracked tooth an emergency?",
        answer:
          "A painful crack is worth a prompt dental visit. A tooth broken by an injury, or a crack with swelling or fever, needs same-day care.",
      },
      {
        question: "Does a cracked tooth always need a root canal?",
        answer:
          "No. Many cracks are fixed with a filling or crown. A root canal is needed when the crack has reached the pulp inside the tooth.",
      },
      {
        question: "Why does my tooth hurt when I stop biting?",
        answer:
          "Sharp pain when you bite or release is a classic sign of a cracked tooth. Tell your dentist which tooth and what triggers it.",
      },
    ],
    content: [
      {
        body: "A cracked tooth often causes sharp pain when you bite down, pain that comes and goes, or sensitivity to hot and cold. It will not heal on its own, but finding and treating it early often saves the tooth ([American Association of Endodontists](https://www.aae.org/patients/dental-symptoms/cracked-teeth/); [Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/21628-fractured-tooth-cracked-tooth)). Treatment depends on the type of crack and ranges from a filling or crown to a root canal or, if the tooth splits, removal.\n\nThis article is general information, not medical advice.",
      },
      {
        heading: "What are the symptoms of a cracked tooth?",
        body: "Common symptoms include ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/21628-fractured-tooth-cracked-tooth); [American Association of Endodontists](https://www.aae.org/patients/dental-symptoms/cracked-teeth/)):\n\n- Sharp pain when biting or chewing\n- Pain that comes and goes rather than a steady ache\n- Sensitivity to hot, cold or sweet foods\n- Swelling of the gum around one tooth\n\nThe pain can be hard to pin down, which is why cracked teeth are sometimes missed. Some cracks cause no symptoms at all until an infection develops.",
      },
      {
        heading: "What are the types of cracked teeth?",
        body: "The American Association of Endodontists describes five types ([AAE](https://www.aae.org/patients/dental-symptoms/cracked-teeth/)):\n\n| Type | What it is | Usual treatment |\n|---|---|---|\n| Craze lines | Tiny cracks in the outer enamel only | Usually none |\n| Fractured cusp | A piece of the chewing surface breaks off, often around a filling | New filling or crown |\n| Cracked tooth | A crack runs from the chewing surface toward the root | Crown, plus root canal if the pulp is affected |\n| Split tooth | A crack with separate segments | Tooth usually can't be saved whole |\n| Vertical root fracture | A crack that starts in the root | Often extraction, sometimes surgery |",
      },
      {
        heading: "What causes a cracked tooth?",
        body: "Cleveland Clinic lists these common causes ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/21628-fractured-tooth-cracked-tooth)):\n\n- Biting hard foods such as ice, hard candy or popcorn kernels\n- Large fillings, or a root canal without a crown\n- Teeth grinding, often at night. See [teeth grinding (bruxism)](/blog/teeth-grinding-bruxism).\n- Falls, sports injuries or accidents\n- Age: people 50 and older are more likely to crack a tooth",
      },
      {
        heading: "How do dentists diagnose and treat a cracked tooth?",
        body: "A dentist may have you bite on a small stick, shine a light through the tooth, use a dye, or take X-rays, sometimes including a 3D scan. Some patients are referred to an endodontist, a root canal specialist ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/21628-fractured-tooth-cracked-tooth)).\n\nDepending on the crack, treatment may include bonding, a [dental crown](/blog/dental-crowns-complete-guide), a [root canal](/blog/what-is-a-root-canal), or removing the tooth and replacing it with a bridge or implant. The AAE notes that once treated, most cracked teeth keep working for years ([AAE](https://www.aae.org/patients/dental-symptoms/cracked-teeth/)). Learn [which kind of dentist does what](/blog/types-of-dentists), or [find an endodontist](/dentists?specialty=Endodontics).",
      },
      {
        heading: "What should I do until my appointment?",
        body: "You can't fix a crack at home, but you can ease symptoms ([Cleveland Clinic](https://my.clevelandclinic.org/health/diseases/21628-fractured-tooth-cracked-tooth)):\n\n- Chew on the other side and avoid very hot, cold or hard foods.\n- Hold an ice pack against your cheek for swelling.\n- Rinse with salt water.\n- Take an over-the-counter pain reliever, following the label.\n\nIf a tooth broke in an accident, or you have swelling or fever, read [emergency dentist or ER?](/blog/emergency-dentist-vs-er) for where to go.",
      },
      {
        heading: "How can I prevent cracked teeth?",
        body: "Wear a mouth guard for contact sports, ask your dentist about a night guard if you grind your teeth, and avoid chewing ice, hard candy or fingernails or opening packages with your teeth. Regular checkups help catch cracks early. [Find a dentist near you](/dentists).",
      },
      {
        heading: "Sources",
        body: "- [American Association of Endodontists, Cracked teeth](https://www.aae.org/patients/dental-symptoms/cracked-teeth/)\n- [Cleveland Clinic, Cracked tooth (fractured tooth)](https://my.clevelandclinic.org/health/diseases/21628-fractured-tooth-cracked-tooth)",
      },
    ],
  },
  {
    slug: "hipaa-responding-to-patient-reviews",
    title: "How to Respond to Negative Patient Reviews Without Violating HIPAA",
    seoTitle: "Responding to Patient Reviews Without Violating HIPAA",
    description:
      "Dental practices have paid HHS settlements over review replies that revealed patient details. Learn what not to say, a safe reply and a simple review policy.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 15, 2026",
    readTime: "6 min read",
    category: "Practice Operations",
    excerpt:
      "Never confirm someone is a patient or mention their care in a public reply. A short, general response and an offline follow-up keep the practice safe.",
    image: "/blog/images/hero-04-google-business-profile-dentists.webp",
    imageAlt: "Dental front-desk team member reviewing a tablet beside the reception counter",
    imageCaption: "Give one trained person ownership of review replies, and keep patient details out of every public post.",
    faqs: [
      {
        question: "Can a dentist respond to a negative review?",
        answer:
          "Yes, but the reply must not disclose protected health information. HHS's Office for Civil Rights has said providers cannot disclose patients' health information when responding to negative online reviews.",
      },
      {
        question: "Can I confirm the reviewer is our patient?",
        answer:
          "Treat that as off limits. Even confirming that someone is a patient can disclose information about them. Reply in general terms and invite them to contact the office directly.",
      },
      {
        question: "What if the patient already shared their own details in the review?",
        answer:
          "That does not give the practice permission to discuss their care publicly. Keep your reply general even when the reviewer is specific.",
      },
      {
        question: "Can we ask happy patients to leave reviews?",
        answer:
          "Yes, you can ask patients to review you, but follow the review platform's rules and do not reply to positive reviews with treatment details either.",
      },
    ],
    content: [
      {
        body: "You can respond to a negative review, but never confirm that the reviewer is a patient or mention their treatment, appointments, billing or insurance in a public reply. The HHS Office for Civil Rights (OCR) put it plainly when it settled with a dental practice in 2022: providers cannot disclose patients' protected health information when responding to negative online reviews ([HHS](https://www.hhs.gov/about/news/2022/12/14/hhs-civil-rights-office-enters-settlement-with-dental-practice-over-disclosures-of-patients-protected-health-information.html)). A short, general reply that moves the conversation offline is the safe approach.\n\nThis article is general information, not legal advice. Check your own policies with your compliance adviser.",
      },
      {
        heading: "Have dental practices really been fined for review replies?",
        body: "Yes. OCR has acted against dental practices over review responses more than once:\n\n| Practice | Year | Outcome | What happened |\n|---|---|---|---|\n| Elite Dental Associates (Dallas, TX) | 2019 | $10,000 settlement and corrective action plan | Social media disclosures of patients' health information ([HHS](https://www.hhs.gov/hipaa/for-professionals/compliance-enforcement/agreements/elite/index.html)) |\n| Dr. U. Phillip Igbinadolor, D.M.D. & Associates (NC) | 2022 | $50,000 civil money penalty | Disclosed a patient's information on a webpage replying to a negative review ([HHS](https://www.hhs.gov/hipaa/for-professionals/compliance-enforcement/agreements/upi/index.html)) |\n| New Vision Dental (CA) | 2022 | $23,000 settlement and two years of monitoring | Disclosed patient names, treatment and insurance information in replies to online reviews ([HHS](https://www.hhs.gov/about/news/2022/12/14/hhs-civil-rights-office-enters-settlement-with-dental-practice-over-disclosures-of-patients-protected-health-information.html)) |\n\nThe dollar amounts are only part of the cost. Each case also brought an investigation and, in two cases, a corrective action plan.",
      },
      {
        heading: "What should a dental office never say in a review reply?",
        body: "Leave out anything that tells the public something about a patient:\n\n- That the reviewer is, or was, a patient\n- Dates of visits, missed appointments or cancellations\n- Procedures, diagnoses, X-ray findings or treatment plans\n- Bills, balances, insurance or payment history\n- Anything said in the chair or on the phone\n\nThis holds even when the reviewer has already shared those details themselves.",
      },
      {
        heading: "What is a HIPAA-safe reply to a bad review?",
        body: "Keep it short, general and the same for everyone. For example:\n\n> Thank you for your feedback. We take every concern seriously, but privacy rules keep us from discussing anyone's care online. Please call our office manager at the main number so we can talk this through directly.\n\nThis reply does not confirm a patient relationship, does not argue, and gives a real path to resolve the problem. Use a similar general reply for positive reviews, such as thanking the reviewer without naming any treatment.",
      },
      {
        heading: "How should a practice set up a review policy?",
        body: "- [ ] Name one trained person who owns public replies, with a backup.\n- [ ] Keep two or three approved reply templates and use them word for word.\n- [ ] Route every complaint to a private call or message, never a public thread.\n- [ ] Include review replies in your HIPAA training and your written privacy policies.\n- [ ] If a vendor or AI tool drafts replies, have a person approve each one and make sure the vendor handles patient information under a business associate agreement. Our guide to [using AI safely under HIPAA](/blog/hipaa-ai-dental-practice) covers this.\n- [ ] Report a review that breaks the platform's rules through the platform, instead of rebutting it publicly.",
      },
      {
        heading: "How do reviews fit with your online listings?",
        body: "Reviews appear next to your listings, so the facts there should be right too. Keep your hours, phone and address accurate on your [Google Business Profile](/for-dentists/google-business-profile-strategy), and [claim your free listing](/claim) on our directory so you control what patients see. Our [listing claim guide](/blog/claim-your-dental-practice-listing) walks through it.",
      },
      {
        heading: "Sources",
        body: "- [HHS, Civil Rights Office settlement with New Vision Dental (December 14, 2022)](https://www.hhs.gov/about/news/2022/12/14/hhs-civil-rights-office-enters-settlement-with-dental-practice-over-disclosures-of-patients-protected-health-information.html)\n- [HHS, Civil money penalty: Dr. U. Phillip Igbinadolor, D.M.D. & Associates](https://www.hhs.gov/hipaa/for-professionals/compliance-enforcement/agreements/upi/index.html)\n- [HHS, Elite Dental Associates settlement (October 2, 2019)](https://www.hhs.gov/hipaa/for-professionals/compliance-enforcement/agreements/elite/index.html)",
      },
    ],
  },
  {
    slug: "improve-dental-case-acceptance",
    title: "How to Improve Dental Case Acceptance: A Step-by-Step Guide for Practices",
    seoTitle: "How to Improve Dental Case Acceptance",
    description:
      "Patients say yes when they understand the plan and can see how to pay for it. A practical case acceptance process based on ADA guidance, with a free calculator.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 15, 2026",
    readTime: "7 min read",
    category: "Practice Operations",
    excerpt:
      "Explain the plan in plain words, talk money in private, book the next step within a week, and track every unscheduled plan.",
    image: "/blog/images/northern-virginia-family-dentist-hero.webp",
    imageAlt: "Dentist walking a parent and child through a treatment plan on a tablet",
    imageCaption: "Visuals and plain language help patients understand why treatment matters.",
    faqs: [
      {
        question: "What is dental case acceptance?",
        answer:
          "Case acceptance is the share of recommended treatment that patients agree to and schedule. Practices usually track it by number of plans and by dollar value.",
      },
      {
        question: "How do I calculate my case acceptance rate?",
        answer:
          "Divide the value of treatment patients accepted by the value of treatment presented over the same period. Our free case acceptance calculator does the math and shows the value of unscheduled treatment.",
      },
      {
        question: "Should the dentist talk about cost in the chair?",
        answer:
          "The ADA advises that a financial or treatment coordinator review costs in a private space, not while the patient is in the dental chair.",
      },
      {
        question: "Should we offer medical credit cards?",
        answer:
          "Explain all options first, including your own payment plans and any zero-interest options. The CFPB has warned that deferred-interest medical credit cards can leave patients owing interest back to the purchase date.",
      },
    ],
    content: [
      {
        body: "To improve case acceptance, explain treatment in plain language with visuals, discuss cost privately with a trained coordinator, offer clear ways to pay, and bring patients back to decide within a week. The ADA notes that a practice's success is directly related to patients' acceptance of treatment, and that patients are less likely to return the longer they wait ([ADA, Patient case presentations](https://www.ada.org/resources/practice/practice-management/case-presentations); [ADA, Accepted patient treatment](https://www.ada.org/resources/practice/practice-management/accepted-treatment)).\n\nThe steps below turn that guidance into a repeatable process.",
      },
      {
        heading: "Step 1: Measure your current case acceptance",
        body: "Start with a baseline. For one month, record every treatment plan presented, its value, and whether it was scheduled. Then work out two numbers:\n\n- **Plan acceptance:** plans scheduled divided by plans presented\n- **Dollar acceptance:** value scheduled divided by value presented\n\nA big gap between the two usually means patients accept small plans and stall on large ones. Our free [case acceptance calculator](/dentist-success-hub/tools/case-acceptance-calculator) estimates accepted production and the value of treatment left unscheduled.",
      },
      {
        heading: "Step 2: Present the case as a conversation",
        body: "The ADA recommends a planned presentation delivered as a natural conversation, not a sales pitch ([ADA](https://www.ada.org/resources/practice/practice-management/case-presentations)). In practice:\n\n1. **Use plain words and short sentences.** One idea per sentence.\n2. **Explain why,** what happens during and after treatment, and the risks of both accepting and declining.\n3. **Break big plans into pieces,** such as one area of the mouth at a time.\n4. **Show, don't tell.** Use X-rays, intraoral photos and diagrams. Get a signed photo release before using patient photos.\n5. **Pick the right room.** The ADA suggests the operatory for minor work and a private consultation room for major or multi-visit treatment.",
      },
      {
        heading: "Step 3: Talk about money in private",
        body: "Once the patient agrees with the plan, the ADA advises having a financial or treatment coordinator review costs in a private space, not while the patient is in the dental chair ([ADA](https://www.ada.org/resources/practice/practice-management/accepted-treatment)). The ADA Health Policy Institute lists affordability among the top reasons adults avoid the dentist ([ADA Health Policy Institute](https://www.ada.org/resources/research/health-policy-institute/dental-care-market)), so a clear cost conversation is often the deciding step.\n\nGive every patient a written estimate that shows the fee, the expected insurance payment and their share. Be precise about network status. Our guide to [insurance and in-network questions](/blog/dentist-accepts-insurance-vs-in-network) explains what patients are really asking.",
      },
      {
        heading: "Step 4: Offer payment options patients can trust",
        body: "Lay out every option before you hand over a financing application: paying in full, phasing treatment, your in-house payment plan, and any zero-interest options.\n\nIf you offer medical credit cards, explain the terms clearly. The Consumer Financial Protection Bureau found that patients paid $1 billion in deferred interest on medical credit cards and loans from 2018 to 2020, and that deferred-interest plans can make all accrued interest come due at the end of the promotional period ([CFPB](https://www.consumerfinance.gov/about-us/newsroom/cfpb-report-highlights-costly-credit-cards-and-loans-pushed-on-patients)). A patient who feels misled about financing rarely comes back.",
      },
      {
        heading: "Step 5: Book the decision visit within a week",
        body: "The ADA recommends that patients needing extensive treatment return within one week to discuss options, and suggests having the patient sign the treatment plan to show they understand it, which does not commit them to treatment ([ADA](https://www.ada.org/resources/practice/practice-management/accepted-treatment)). Book that visit before the patient leaves.",
      },
      {
        heading: "Step 6: Follow up on every unscheduled plan",
        body: "Keep a list of unscheduled treatment and give one person ownership of it. A good rhythm:\n\n- [ ] Call within two business days to answer questions.\n- [ ] Follow up again at two weeks and at 30 days.\n- [ ] Flag unscheduled treatment at the patient's next recall visit.\n\nThe same process that keeps hygiene recall full works here. See our guide to [recall and reactivation](/blog/dental-recall-system-reactivation), and make sure plans don't stall at the scheduling step with our tips to [reduce no-shows](/blog/reduce-dental-no-shows).",
      },
      {
        heading: "Track it monthly",
        body: "Recalculate plan and dollar acceptance each month and review a few declined cases as a team. Ask what the patient needed that they didn't get: a clearer explanation, a cheaper first phase, or a follow-up call. Find more free practice tools in the [Dentist Success Hub](/dentist-success-hub).",
      },
      {
        heading: "Sources",
        body: "- [American Dental Association, Patient case presentations](https://www.ada.org/resources/practice/practice-management/case-presentations)\n- [American Dental Association, Accepted patient treatment](https://www.ada.org/resources/practice/practice-management/accepted-treatment)\n- [ADA Health Policy Institute, Dental care market](https://www.ada.org/resources/research/health-policy-institute/dental-care-market)\n- [Consumer Financial Protection Bureau, Report on medical credit cards and loans (May 4, 2023)](https://www.consumerfinance.gov/about-us/newsroom/cfpb-report-highlights-costly-credit-cards-and-loans-pushed-on-patients)",
      },
    ],
  },
];
