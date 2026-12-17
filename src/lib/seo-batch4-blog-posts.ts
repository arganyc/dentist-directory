import type { BlogPost } from "./blog";

// SEO/GEO/AEO batch 4 (December 16, 2026). Editorial Team byline; bodies use
// the safe Markdown subset in src/lib/blog-content.ts. Each article opens with
// a direct answer, uses question-style headings and ends with its sources.
// Heroes reuse existing site images; no video was added because none could
// be opened and confirmed for these topics.
export const seoBatch4BlogPosts: BlogPost[] = [
  {
    slug: "good-faith-estimate-dental-care",
    title: "Good Faith Estimates for Dental Care: Your Rights When You Pay Out of Pocket",
    seoTitle: "Dental Good Faith Estimates: Your Rights",
    description:
      "Paying for dental work without insurance? You can usually get a written good faith estimate, and dispute a bill that runs $400 or more over it. Here's how.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 16, 2026",
    readTime: "6 min read",
    category: "Financial",
    excerpt:
      "If you're uninsured or choose not to use insurance, a dental office generally has to give you a written estimate before scheduled care, and you can dispute a bill well above it.",
    image: "/blog/images/hero-02-dentist-insurance-in-network.webp",
    imageAlt: "Patient on the phone holding a card in a dental office waiting room, asking about costs before booking",
    imageCaption: "Ask for a written good faith estimate when you schedule care you plan to pay for yourself.",
    faqs: [
      {
        question: "Do dentists have to give a good faith estimate?",
        answer:
          "Generally yes, for patients who are uninsured or who choose not to use coverage. In a February 2023 clarification to the American Dental Association, CMS said dental providers are generally required to give uninsured and self-pay patients a good faith estimate of expected charges.",
      },
      {
        question: "When should I get the estimate?",
        answer:
          "If you schedule care at least 3 business days ahead, the estimate is due within 1 business day of scheduling. If you schedule at least 10 business days ahead, it is due within 3 business days. If you simply ask for one, it is due within 3 business days of your request.",
      },
      {
        question: "What if my dental bill is much higher than the estimate?",
        answer:
          "If the bill from that provider is at least $400 more than its good faith estimate, you may be able to use the federal patient-provider dispute resolution process. You generally need to start it within 120 calendar days of receiving the initial bill.",
      },
      {
        question: "I have a dental-only plan. Do I get an estimate?",
        answer:
          "Usually not if the plan covers the service and the claim goes to it. CMS said a good faith estimate is still required when the dental plan does not cover the service, or when you choose not to submit a claim to it, and you have no other coverage for that service.",
      },
    ],
    content: [
      {
        body: "If you're paying for dental care yourself, either because you have no insurance or because you choose not to use it, the dental office generally has to give you a written good faith estimate of expected charges when you schedule care at least 3 business days ahead, or whenever you ask. If the final bill from that office is $400 or more above its estimate, you can usually dispute it through a federal process within 120 days of the first bill.\n\nThese rights come from the federal No Surprises Act. This article explains how they apply to dental care. It is general information, not legal or financial advice.",
      },
      {
        heading: "Who is entitled to a good faith estimate at the dentist?",
        body: "The estimate is for patients who are **uninsured** or **self-pay**. Self-pay means you have coverage but decide not to have a claim sent to it, for example because the treatment isn't covered or paying cash costs less.\n\nThe Centers for Medicare & Medicaid Services (CMS) confirmed in a February 2023 email to the American Dental Association that dental providers are generally required to give uninsured patients a good faith estimate. Dental-only plans add one wrinkle. CMS treats a limited-scope dental plan as an \"excepted benefit,\" so a person with only that plan is generally not considered uninsured. An estimate is still required when:\n\n- the dental plan doesn't cover the service you're scheduling and you have no other coverage for it, or\n- you choose not to have a claim submitted to the dental plan and you have no other coverage for it.\n\nThe office can decide which group you fall into by asking you. Tell the front desk plainly if you plan to pay for a procedure yourself. For a refresher on how dental plans work, see our guide to [dental insurance](/blog/dental-insurance-explained).",
      },
      {
        heading: "When does the dental office have to give it to you?",
        body: "CMS guidance sets the timing by how far ahead the care is booked:\n\n| When you schedule or ask | Estimate is due |\n| --- | --- |\n| Care booked at least 3 business days ahead | Within 1 business day of scheduling |\n| Care booked at least 10 business days ahead | Within 3 business days of scheduling |\n| You ask for an estimate (no appointment needed) | Within 3 business days of your request |\n\nBusiness days are Monday through Friday. Estimates are not required for emergency care. You don't need to book first to get one, which makes the estimate a useful way to compare offices before you commit. Our guide to finding an [affordable dentist without insurance](/blog/affordable-dentist-no-insurance) covers other ways to bring costs down.",
      },
      {
        heading: "What should the estimate include?",
        body: "Under the CMS guidance for providers, a good faith estimate should list:\n\n- your name and date of birth\n- a plain-language description of the main service, such as a crown or a root canal\n- an itemized list of the items and services expected, with service codes and expected charges\n- the provider's name, National Provider Identifier (NPI), tax ID and location\n- a note that the estimate is only an estimate and is not a contract\n- a description of your right to dispute a bill that is well above the estimate\n\nEach estimate covers one provider or facility. If an oral surgeon and a separate anesthesia provider are both involved, you may receive more than one. For care that repeats over time, such as a course of orthodontic visits, one estimate can cover up to 12 months if it states how often and how many services are expected. Care beyond 12 months needs a new estimate.\n\nIf your treatment plan seems large, a [second opinion on the treatment plan](/blog/second-opinion-dental-treatment-plan) is reasonable, and estimates from both offices make the comparison easier.",
      },
      {
        heading: "How do you dispute a dental bill that's higher than the estimate?",
        body: "The patient-provider dispute resolution process applies when the bill from a provider is **at least $400 more** than that provider's estimate. The test is per provider, so compare each bill with the matching estimate.\n\n1. Keep a copy of the good faith estimate and the bill.\n2. Call the office first. Ask why the charges are higher and whether it will adjust the bill. Differences sometimes come from services added during treatment, which you can talk through.\n3. If that doesn't resolve it, start the federal dispute within **120 calendar days** of receiving the initial bill. CMS's medical bill rights pages explain how to start.\n4. Expect an administrative fee. HHS set it at $25 in its 2022 guidance. If the final amount you owe ends up lower than the bill, the fee is subtracted from what you pay.",
      },
      {
        heading: "Checklist before you schedule self-pay dental work",
        body: "- [ ] Tell the office you're paying yourself for this procedure.\n- [ ] Ask for a written good faith estimate, even if you haven't booked yet.\n- [ ] Check that the estimate lists each service you expect, with a price for each.\n- [ ] Ask whether another provider, such as a lab or anesthesia, will bill separately.\n- [ ] Ask about payment plans or in-office membership plans, and get the terms in writing.\n- [ ] Keep the estimate with your records until the bill is settled.\n\nYou can [search the directory](/dentists) or browse [dentists by state](/dentists-by-state) to compare offices near you.",
      },
      {
        heading: "Sources",
        body: "- [Centers for Medicare & Medicaid Services, Know your rights when you aren't using health insurance](https://www.cms.gov/medical-bill-rights/know-your-rights/no-insurance)\n- [CMS, Guidance on good faith estimates and patient-provider dispute resolution for providers and facilities (CMS-9908-IFC)](https://www.cms.gov/cciio/resources/regulations-and-guidance/downloads/guidance-good-faith-estimate-patient-provider-dispute-resolution-process-for-providers-facilities-cms-9908-ifc.pdf)\n- [CMS, Providers: payment resolution with patients](https://www.cms.gov/initiatives/no-surprise-billing/overview/policies-resources/providers-payment-resolution-patients)\n- [ADA News, ADA receives clarification on No Surprises Act (February 2023)](https://adanews.ada.org/ada-news/2023/february/ada-receives-clarification-on-no-surprises-act/)",
      },
    ],
  },
  {
    slug: "antibiotics-before-dental-work",
    title: "Do You Need Antibiotics Before Dental Work? Who Should Premedicate and Who Shouldn't",
    seoTitle: "Antibiotics Before Dental Work: Who Needs Them",
    description:
      "Most people don't need antibiotics before dental work. See which heart conditions still call for them, what changed for joint replacements, and what to ask.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 16, 2026",
    readTime: "6 min read",
    category: "Patient Guides",
    excerpt:
      "Antibiotics before dental visits are now reserved for a small group of heart patients. Most people with joint replacements no longer need them, but the decision is made with your care team.",
    image: "/blog/images/hero-second-opinion-dental-treatment-plan.webp",
    imageAlt: "Patient and dental team member reviewing health history paperwork together at a table",
    imageCaption: "Tell your dentist about heart conditions, joint replacements and medicine allergies before treatment.",
    faqs: [
      {
        question: "Who needs antibiotics before dental work?",
        answer:
          "Under the American Heart Association's 2021 statement, antibiotics are recommended only for people at the highest risk of a bad outcome from infective endocarditis. That includes people with prosthetic heart valves or prosthetic material used to repair a valve, a past case of infective endocarditis, certain congenital heart conditions, and heart transplant recipients with valve problems.",
      },
      {
        question: "Do I need antibiotics before the dentist if I have a joint replacement?",
        answer:
          "Generally no. The American Dental Association's 2015 guideline says antibiotics are not recommended before dental procedures to prevent prosthetic joint infection. Any exception should be a shared decision between you, your dentist and your orthopedic surgeon.",
      },
      {
        question: "Which dental procedures are covered by the heart guidance?",
        answer:
          "For people in the highest-risk heart groups, antibiotics are recommended before procedures that involve manipulating the gum tissue, the area around the tip of the tooth root, or that break through the lining of the mouth. Your dentist decides which planned treatments qualify.",
      },
      {
        question: "I'm allergic to penicillin. What changed?",
        answer:
          "The 2021 American Heart Association statement no longer recommends clindamycin as the alternative for people allergic to amoxicillin or ampicillin, because it may cause more frequent and severe reactions. Your dentist or physician will choose an alternative based on your allergy history.",
      },
    ],
    content: [
      {
        body: "Most people don't need antibiotics before dental work. Current guidance reserves \"premedication\" for a small group of people with specific heart conditions that put them at the highest risk if an infection reaches the heart lining or valves. For people with hip or knee replacements, the American Dental Association (ADA) says antibiotics are generally not recommended before dental procedures.\n\nThis article is educational information only, not medical or dental advice. Don't start, skip or change an antibiotic on your own. Your dentist, cardiologist or orthopedic surgeon makes this call with you.",
      },
      {
        heading: "Why were antibiotics given before dental visits in the first place?",
        body: "Some dental treatments, such as cleanings below the gumline or extractions, can let mouth bacteria into the bloodstream for a short time. In a person with certain heart conditions, those bacteria could, in rare cases, cause infective endocarditis, an infection of the heart's inner lining or valves. Taking an antibiotic shortly before treatment was meant to lower that risk.\n\nOver time, expert groups narrowed who should take them. Antibiotics carry their own risks, including allergic reactions and side effects, so they are now limited to people for whom the benefit is most likely to outweigh the harm.",
      },
      {
        heading: "Which heart conditions still call for antibiotics?",
        body: "The ADA summarizes the American Heart Association's 2021 statement, which kept the 2007 approach of limiting antibiotics to people at the **highest risk of a bad outcome**:\n\n- prosthetic heart valves, including valves placed by catheter and homografts\n- prosthetic material used to repair a valve, such as annuloplasty rings or chords\n- a previous case of infective endocarditis\n- a heart transplant with valve regurgitation from a structurally abnormal valve\n- unrepaired cyanotic congenital heart disease, including palliative shunts and conduits\n- a repaired congenital heart defect with a remaining shunt or leak at or next to a prosthetic patch or device\n\nFor these groups, antibiotics are recommended before dental procedures that involve **manipulating the gum tissue**, the area around the root tip, or **perforating the lining of the mouth**. If you're in one of these categories, your cardiologist and dentist will plan this together.",
      },
      {
        heading: "What about hip and knee replacements?",
        body: "This is the change that surprises many people. The ADA's 2015 clinical practice guideline states that, in general, antibiotics are **not recommended** before dental procedures to prevent infection of a prosthetic joint.\n\nThat doesn't mean never. The ADA says decisions about timing dental care and any rare use of antibiotics should come from a shared conversation between you, your dentist and your orthopedic team, rather than automatic premedication or delaying care. If your surgeon has given you specific instructions, bring them to your dental visit so everyone is working from the same plan.\n\nKeeping your mouth healthy still matters. Treating [gum disease](/blog/gum-disease-signs-treatment) and getting a [deep cleaning](/blog/what-is-a-deep-cleaning-dental) when it's needed reduces the bacteria that started this concern.",
      },
      {
        heading: "What changed for people allergic to penicillin?",
        body: "The 2021 American Heart Association statement no longer recommends **clindamycin** as the alternative for people allergic to amoxicillin or ampicillin, because it may cause more frequent and severe reactions than other options. The ADA's summary lists other alternatives that clinicians may choose, and notes that some of them should not be used in people who have had severe reactions such as anaphylaxis to penicillin.\n\nYou don't need to know the options. You do need to tell your dental team exactly what happened when you reacted to a medicine, because that shapes which one is safe for you.",
      },
      {
        heading: "Questions to ask before your next dental visit",
        body: "- [ ] Have I updated my health history with any new heart diagnosis, valve repair or joint replacement?\n- [ ] Do I fall into one of the highest-risk heart groups, or did an old instruction to premedicate come from earlier guidance?\n- [ ] Has my cardiologist or orthopedic surgeon given written instructions for dental care?\n- [ ] What happened when I had a reaction to an antibiotic, and is that in my chart?\n- [ ] Which parts of my planned treatment involve the gums or the root tip?\n\nNever take leftover antibiotics from an earlier prescription before a visit. If you have diabetes, our guide to [dental care for diabetics](/blog/dental-care-for-diabetics) covers other planning steps. If you need a new dentist, you can [search the directory](/dentists) and check a provider with our guide to [verifying a dentist's license](/blog/verify-dentist-license-npi).",
      },
      {
        heading: "Sources",
        body: "- [American Dental Association, Antibiotic prophylaxis prior to dental procedures](https://www.ada.org/en/resources/ada-library/oral-health-topics/antibiotic-prophylaxis)\n- [American Dental Association, Antibiotics to prevent prosthetic joint infection](https://www.ada.org/en/resources/research/science-and-research-institute/evidence-based-dental-research/antibiotics-to-prevent-prosthetic-joint-infection)",
      },
    ],
  },
  {
    slug: "smoking-vaping-oral-health",
    title: "Smoking, Vaping and Your Mouth: What Tobacco and E-Cigarettes Do to Teeth and Gums",
    seoTitle: "Smoking, Vaping and Oral Health: The Risks",
    description:
      "Smoking doubles your risk of gum disease and raises cavity and oral cancer risk. What cigarettes, chew and vaping do to your mouth, and what quitting changes.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 16, 2026",
    readTime: "6 min read",
    category: "Preventive Care",
    excerpt:
      "Tobacco affects the gums, teeth and soft tissues of the mouth, and vaping isn't risk-free either. Here's what the CDC and FDA say, and how your dentist can help.",
    image: "/blog/images/hero-mouth-sores-canker-vs-cold-sores.webp",
    imageAlt: "Adult checking his mouth and gums in a bathroom mirror",
    imageCaption: "Look for gum changes and white or red patches that don't heal, and tell your dentist about any tobacco or vaping use.",
    faqs: [
      {
        question: "Does smoking cause gum disease?",
        answer:
          "Smoking is a major risk factor. The CDC says people who smoke have twice the risk of gum disease compared with nonsmokers, and the risk rises with how many cigarettes a day and how many years a person smokes. Gum disease treatment may also not work as well for people who smoke.",
      },
      {
        question: "Is vaping bad for your teeth?",
        answer:
          "The FDA says e-cigarettes may harm oral health and may promote gum disease. E-cigarette aerosol can stick to teeth, gums and implants, which may help bacteria stick and lead to cavities, and flavored or sugary e-liquids may make this worse.",
      },
      {
        question: "Can chewing tobacco cause mouth cancer?",
        answer:
          "Yes. The FDA says smokeless tobacco users have a strongly increased risk of oral cancer, especially where the tobacco sits. It can also cause white patches that may become cancerous and red patches that have a high likelihood of becoming cancerous.",
      },
      {
        question: "Does quitting smoking help my mouth?",
        answer:
          "Yes. The FDA says quitting halves the risk of mouth, throat and esophageal cancers five years after quitting, and white patches from smokeless tobacco may go away after quitting. Free help is available at 1-800-QUIT-NOW.",
      },
    ],
    content: [
      {
        body: "Smoking and other tobacco use damage your mouth in several ways. The Centers for Disease Control and Prevention (CDC) says people who smoke have **twice the risk of gum disease** of nonsmokers, and tobacco raises the risk of cavities, tooth loss and oral cancer. E-cigarettes aren't risk-free for the mouth either: the U.S. Food and Drug Administration (FDA) says they may promote gum disease and cavities.\n\nThis article is educational information only, not medical or dental advice. If you notice a sore, patch or lump in your mouth that doesn't heal, contact a dentist or doctor.",
      },
      {
        heading: "How does smoking affect gums and teeth?",
        body: "Gum disease is the biggest everyday risk. The CDC says the risk grows with both how many cigarettes you smoke a day and how many years you've smoked, and that **gum disease treatment may not work as well** for people who smoke. Warning signs include red or puffy gums, gums that bleed or feel sore, pain when chewing, loose or sensitive teeth, and gums pulling away from the teeth. Our guide to [gum disease signs and treatment](/blog/gum-disease-signs-treatment) explains each stage.\n\nTeeth are affected too. The CDC reports that over 40% of adults aged 20 to 64 who currently smoke cigarettes have cavities, compared with 20% of adults who never smoked, and that about 43% of adults aged 65 or older who currently smoke have lost all of their teeth. The FDA adds that smoking stains teeth and can contribute to tooth decay. Tobacco is also a common cause of [bad breath](/blog/bad-breath-causes-and-treatment).",
      },
      {
        heading: "What about cigars, pipes and chewing tobacco?",
        body: "The FDA says cigar smoking can cause mouth and throat cancers even if you don't inhale. Smokeless tobacco, such as dip, snuff and chew, carries a strongly increased risk of oral cancer, especially in the tissues the tobacco touches. It can also:\n\n- cause white patches (leukoplakia) that can turn cancerous\n- cause red patches (erythroplakia) that have a high likelihood of becoming cancerous\n- stain teeth and contribute to tooth decay\n- inflame the gums where it's held, contributing to gingivitis or periodontitis\n\nKnow what to look for with our guide to [oral cancer early signs](/blog/oral-cancer-early-signs), and ask your dentist to check any patch that doesn't go away.",
      },
      {
        heading: "Is vaping safer for your mouth than smoking?",
        body: "The FDA says e-cigarettes are **not risk-free**, though they can generally be a lower-risk option for adults who smoke and switch completely. For the mouth specifically, the FDA notes that:\n\n- e-cigarettes may harm oral health and may promote gum disease\n- aerosol can stick to teeth, gums, the tongue and dental implants, which may help bacteria stick and lead to cavities\n- flavored and sugary e-liquids may make that worse\n- people who vape report dryness, burning, irritation, a bad taste, bad breath and mouth pain\n\nA dry mouth also raises cavity risk; see [dry mouth and cavity risk](/blog/dry-mouth-from-medications) for ways to protect your teeth.",
      },
      {
        heading: "What does quitting change?",
        body: "Quitting lowers risk over time. The FDA says quitting smoking **halves the risk of mouth, throat and esophageal cancers** five years after you stop, and white patches from smokeless tobacco may go away after quitting.\n\nFree help is available. The CDC lists the national quitline at **1-800-QUIT-NOW**, text support by texting QUITNOW to 333888, and the quitSTART app. Your dentist and physician can also help you plan a quit attempt.",
      },
      {
        heading: "What to tell your dentist",
        body: "- What you use (cigarettes, cigars, chew, e-cigarettes) and how often, even if you've cut down.\n- When you quit, if you have.\n- Any sore, patch, lump or color change in your mouth, and how long it has been there.\n- Bleeding or receding gums, loose teeth or new sensitivity.\n\nBeing straightforward helps your dentist look in the right places and set a cleaning schedule that fits your risk. If you need a dentist, [search the directory](/dentists).",
      },
      {
        heading: "Sources",
        body: "- [Centers for Disease Control and Prevention, Smoking, gum disease, and tooth loss](https://www.cdc.gov/tobacco/campaign/tips/diseases/periodontal-gum-disease.html)\n- [CDC, Tobacco use and oral health: at a glance](https://www.cdc.gov/oral-health/data-research/facts-stats/fast-facts-tobacco-use-and-oral-health.html)\n- [U.S. Food and Drug Administration, How tobacco use affects oral health](https://www.fda.gov/tobacco-products/health-effects-tobacco-use/how-tobacco-use-affects-oral-health)",
      },
    ],
  },
  {
    slug: "how-to-clean-dentures",
    title: "How to Clean and Care for Dentures: A Daily Routine That Protects Your Mouth",
    seoTitle: "How to Clean Dentures: A Daily Care Routine",
    description:
      "Brush dentures daily, soak them when they're out, and never use hot water or bleach. A step-by-step denture care routine and signs to see your dentist.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 16, 2026",
    readTime: "5 min read",
    category: "Patient Guides",
    excerpt:
      "Dentures need daily cleaning just like natural teeth. A simple routine keeps them fresh, helps them keep their shape and protects your gums.",
    image: "/blog/images/dmv-dental-implants-hero.webp",
    imageAlt: "Dentist explaining tooth replacement options to an older adult patient with a model",
    imageCaption: "Ask your dentist to check how your dentures fit at your regular visits.",
    faqs: [
      {
        question: "How often should I clean my dentures?",
        answer:
          "At least once a day. The American Dental Association says dentures should be cleaned daily to remove food particles and bacteria, and Mayo Clinic also suggests taking them out and rinsing them after eating.",
      },
      {
        question: "Should I sleep with my dentures in?",
        answer:
          "Mayo Clinic advises soaking dentures overnight, and the American College of Prosthodontists guidance cited by the ADA recommends daily removal. Ask your dentist for advice that fits your dentures, and keep them moist whenever they're out.",
      },
      {
        question: "Can I use regular toothpaste or bleach on dentures?",
        answer:
          "Avoid bleach and powdered household cleaners, which the ADA says may damage dentures. Mayo Clinic advises against abrasive cleaners, stiff brushes and whitening toothpastes. Use a soft brush with a denture cleanser, mild soap or a non-abrasive product your dentist suggests.",
      },
      {
        question: "When should dentures be replaced?",
        answer:
          "The ADA notes replacement should be considered when it has been more than 5 years since the denture was made, and sooner if there are problems such as poor fit, sores or damage. See your dentist if your dentures feel loose.",
      },
    ],
    content: [
      {
        body: "Clean dentures every day: take them out, rinse off food, brush them gently with a soft brush and a denture cleanser or mild soap, and soak them in water or cleanser whenever they're out of your mouth. Never use hot water, bleach or abrasive cleaners, and see your dentist if your dentures start to feel loose or rub.\n\nThis article is educational information only, not dental advice. Follow the instructions your dentist and the cleanser's manufacturer give you.",
      },
      {
        heading: "Why do dentures need daily cleaning?",
        body: "The American Dental Association (ADA) says dentures should be cleaned daily, just like natural teeth, to remove food particles and bacteria. Leftover food and plaque can cause bad breath, stains and irritation of the gums underneath. If you still have some natural teeth with a partial denture, those teeth need their usual brushing and flossing too.",
      },
      {
        heading: "Step-by-step daily denture care",
        body: "1. **Rinse after eating.** Mayo Clinic suggests taking dentures out and rinsing them after meals. Hold them over a folded towel or a sink of water, so they won't break if you drop them.\n2. **Clean your mouth.** After you take them out, clean your gums, tongue and any natural teeth, and remove leftover adhesive.\n3. **Brush the dentures at least daily.** Use a soft-bristle brush and a denture cleanser, mild hand soap or dishwashing liquid. The ADA notes denture cleansers are not for use while the dentures are in your mouth.\n4. **Soak them when they're out.** Keeping dentures in water or a soaking cleanser helps them keep their shape and stops them drying out. Follow the product's soaking time.\n5. **Rinse before wearing.** Rinse thoroughly before putting dentures back in, especially after a soaking solution.\n\nHandle them gently and avoid bending the plastic or clasps when cleaning.",
      },
      {
        heading: "What should you never use on dentures?",
        body: "| Avoid | Why |\n| --- | --- |\n| Hot or boiling water | The ADA and Mayo Clinic say it can warp dentures |\n| Bleach and powdered household cleaners | The ADA says these may damage dentures; Mayo Clinic says bleach can weaken them and change their color |\n| Stiff brushes and harsh, abrasive toothpaste | Mayo Clinic says they can damage the denture surface |\n| Whitening toothpaste | Mayo Clinic says it does little to change denture color |\n\nIf you're unsure about a product, ask your dentist before using it.",
      },
      {
        heading: "Are denture adhesives okay?",
        body: "Adhesives can help, but they shouldn't hide a poor fit. The ADA's summary suggests using a modest amount, about 3 to 4 pea-sized dabs per denture, and notes that adhesives may be only a temporary solution for a denture that doesn't fit well. It also cites the American College of Prosthodontists' advice to remove adhesive daily and to avoid zinc-containing products as a precaution.",
      },
      {
        heading: "When should you see your dentist?",
        body: "- Your dentures feel loose, rock or need more adhesive than before. Mayo Clinic notes loose dentures can cause irritation, sores and infection.\n- You have sore spots, redness or a sore that doesn't heal.\n- A denture is cracked, chipped or a tooth has come off.\n- It has been more than 5 years since the denture was made, the point at which the ADA says replacement should be considered.\n\nKeep regular checkups even without natural teeth, so your dentist can check the fit and the health of your mouth. If you're weighing other options, see [dental implants vs dentures](/blog/dental-implants-vs-dentures) and [implant-supported dentures](/blog/implant-supported-dentures). Our [seniors dental care guide](/blog/seniors-dental-care-guide) covers the wider routine, and you can [search the directory](/dentists) for a dentist near you.",
      },
      {
        heading: "Sources",
        body: "- [American Dental Association, Denture care and maintenance](https://www.ada.org/resources/ada-library/oral-health-topics/dentures)\n- [Mayo Clinic, Denture care: How do I clean dentures?](https://www.mayoclinic.org/diseases-conditions/dentures/expert-answers/faq-20058375)",
      },
    ],
  },
  {
    slug: "tooth-erosion-acidic-drinks",
    title: "Tooth Erosion From Acidic Drinks: Is Sparkling Water Bad for Your Teeth?",
    seoTitle: "Tooth Erosion From Acidic Drinks",
    description:
      "Soda, juice and sports drinks can wear away enamel. Learn the signs of tooth erosion, whether sparkling water is safe, and habits that protect your teeth.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 16, 2026",
    readTime: "6 min read",
    category: "Preventive Care",
    excerpt:
      "Acid from drinks and stomach reflux can dissolve enamel without any bacteria involved. Plain sparkling water is generally fine; frequent sipping of acidic drinks is the bigger problem.",
    image: "/blog/images/hero-fluoride-in-drinking-water.webp",
    imageAlt: "Parent and child filling a glass with tap water at a kitchen sink",
    imageCaption: "Plain water, especially fluoridated tap water, is the most tooth-friendly drink.",
    faqs: [
      {
        question: "Is sparkling water bad for your teeth?",
        answer:
          "Plain sparkling water is generally fine. The ADA's MouthHealthy site says a study found it had about the same effect on enamel as regular water. Citrus-flavored and sweetened versions are a different story: they can be more acidic or add sugar.",
      },
      {
        question: "What is the difference between tooth erosion and a cavity?",
        answer:
          "The American Dental Association defines erosion as the chemical loss of tooth structure caused by acids that do not come from mouth bacteria, such as acidic drinks or stomach acid. Cavities are caused by acids made by bacteria in plaque.",
      },
      {
        question: "Should I brush right after drinking something acidic?",
        answer:
          "The ADA suggests rinsing with water rather than brushing immediately after acidic drinks. Ask your dentist how long to wait before brushing.",
      },
      {
        question: "Can enamel erosion be reversed?",
        answer:
          "Lost tooth structure doesn't grow back. The ADA says management focuses on preventing further loss through changes in diet and habits and, when needed, restorative treatment.",
      },
    ],
    content: [
      {
        body: "Tooth erosion is enamel loss caused by acid that doesn't come from mouth bacteria, most often from acidic drinks or stomach acid. Soda, sports drinks and fruit juice are common causes, especially when sipped throughout the day. Plain sparkling water is generally fine for teeth, but citrus-flavored and sweetened versions carry more risk.\n\nThis article is educational information only, not dental or medical advice. If your teeth have become sensitive, shiny or thinner-looking, ask your dentist to check for erosion.",
      },
      {
        heading: "What is tooth erosion, and how is it different from a cavity?",
        body: "The American Dental Association (ADA) defines dental erosion as the chemical loss of mineralized tooth structure caused by acids **not** made by mouth bacteria. Cavities are different: they start when bacteria in plaque turn sugar into acid. Our guide to [what causes cavities](/blog/what-causes-cavities) explains that process.\n\nErosion is common. The ADA cites U.S. survey data estimating erosive tooth wear in 45.9% of children and up to 80% of adults. Because the lost enamel doesn't grow back, prevention matters most.",
      },
      {
        heading: "Which drinks and foods cause erosion?",
        body: "The ADA names soft drinks, sports drinks and fruit juices, with a pH of about 2.0 to 3.5, as a primary cause from outside the body. It cites a 2016 study that found 93% of 379 U.S. beverages tested had a pH below 4.0. Acidic, sour candies and snacks are also risk factors.\n\nHow you drink matters as much as what you drink. Sipping an acidic drink slowly over hours bathes teeth in acid again and again.\n\n**Is sparkling water a problem?** The ADA's MouthHealthy site says plain sparkling water is slightly more acidic than still water, but a study found it had about the same effect on enamel as regular water, so it's generally fine. Citrus-flavored sparkling waters can be more acidic, and sweetened versions are really sugar-sweetened drinks that raise cavity risk. Plain, fluoridated water is still the best choice; see [fluoride in drinking water](/blog/fluoride-in-drinking-water).",
      },
      {
        heading: "Can stomach acid erode teeth?",
        body: "Yes. The ADA says stomach acid reaching the mouth from gastroesophageal reflux disease (GERD) can erode teeth, and acid reaching the teeth during sleep is especially damaging. Repeated vomiting, including severe vomiting during pregnancy, can wear the inner surfaces of the upper front teeth. If you have frequent heartburn or vomiting, tell both your physician and your dentist, since treating the cause protects your teeth. Our guide to [dental care during pregnancy](/blog/dental-care-during-pregnancy) has more for expecting parents.",
      },
      {
        heading: "What are the signs of tooth erosion?",
        body: "The ADA notes that early erosion is hard to spot because there are often no clear symptoms. Signs your dentist may see include:\n\n- enamel that looks smooth, glossy or \"melted\"\n- cupped or flattened chewing surfaces\n- shallow dips on smooth tooth surfaces\n- sensitivity to cold or sweet, with no staining in the worn areas\n\nSensitivity has several causes; see our [tooth sensitivity guide](/blog/tooth-sensitivity-complete-guide) for the others.",
      },
      {
        heading: "How to protect your enamel",
        body: "These habits come from the ADA's guidance on erosion:\n\n- [ ] Drink acidic drinks with meals or in one sitting rather than sipping all day.\n- [ ] Don't swish or hold acidic drinks in your mouth.\n- [ ] Use a straw placed behind the front teeth to limit contact.\n- [ ] Rinse with water afterward instead of brushing right away.\n- [ ] Chew sugar-free gum to boost saliva, which helps neutralize acid.\n- [ ] Brush with a soft brush and fluoride toothpaste; ask whether a [fluoride treatment](/blog/fluoride-treatment-adults) makes sense for you.\n\nIf erosion has already caused damage, your dentist may suggest bonding, crowns or other repairs. You can [search the directory](/dentists) or browse [dentists by state](/dentists-by-state) to book a checkup.",
      },
      {
        heading: "Sources",
        body: "- [American Dental Association, Dental erosion](https://www.ada.org/en/resources/ada-library/oral-health-topics/dental-erosion)\n- [ADA MouthHealthy, The truth about sparkling water and your teeth](https://www.mouthhealthy.org/nutrition/the-truth-about-sparkling-water-and-your-teeth)",
      },
    ],
  },
];
