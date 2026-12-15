import type { BlogPost } from "./blog";

// SEO/GEO/AEO batch 2 (December 15, 2026). Editorial Team byline; bodies use
// the safe Markdown subset in src/lib/blog-content.ts. Each article opens with
// a direct answer, uses question-style headings and cites its sources.
// "how-to-choose-a-dentist" replaces the older post of the same slug.
export const seoBatch2BlogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-a-dentist",
    title: "How to Choose a Dentist: 12 Questions to Ask Before You Book",
    description:
      "Not sure how to choose a dentist? Use these 12 questions on location, insurance, licensing, emergencies and costs, then compare dentists near you.",
    author: "UsDentistsDirectory Editorial Team",
    date: "June 20, 2026",
    updatedDate: "December 15, 2026",
    readTime: "7 min read",
    category: "Patient Guides",
    excerpt:
      "Start with practical fit, check the license, then meet the dentist before you commit to treatment. Twelve questions to compare dentists side by side.",
    image: "/blog/images/preventive-dental-cleaning-checkup-hero.webp",
    imageAlt: "Dentist and dental assistant talking with a patient in a modern treatment room",
    imageCaption: "Treat a first visit as a chance to see whether the dentist explains things clearly.",
    faqs: [
      {
        question: "How do I choose a dentist if I have no insurance?",
        answer:
          "Ask offices for their self-pay prices and any payment plans, and check dental school clinics and community health centers, which often charge less.",
      },
      {
        question: "How often should I switch dentists?",
        answer:
          "There is no set rule. Consider switching if you cannot get timely appointments, do not feel heard, or have moved too far away to keep regular checkups.",
      },
      {
        question: "Is a general dentist the same as a family dentist?",
        answer:
          "Mostly, yes. A family dentist is a general dentist who sees patients of all ages, including children.",
      },
      {
        question: "Can I meet a dentist before booking treatment?",
        answer:
          "Yes. The American Dental Association suggests treating a first visit as a chance to ask questions and see the office before you commit to treatment.",
      },
    ],
    content: [
      {
        body: "To choose a dentist, start with practical fit (location, hours, insurance and emergency care), then check that the dentist is licensed in your state, and meet them before you commit to treatment. The American Dental Association suggests bringing your records and questions to a first visit and choosing a dentist you would trust as part of your wider health care team ([ADA MouthHealthy](https://www.mouthhealthy.org/dental-care/how-to-choose-a-dentist)).\n\nThe 12 questions below help you compare dentists side by side, whether you are new to a city or simply ready for a change.",
      },
      {
        heading: "What should I look for first when choosing a dentist?",
        body: "Look for a dentist you can actually get to and afford. A great dentist across town is no help if you cannot make appointments.\n\n1. **Is the office close to home, work or school?** Short trips make it easier to keep regular checkups.\n2. **Do the office hours fit your week?** Ask about early, evening or Saturday appointments if you work standard hours.\n3. **Is the dentist in your insurance network?** Out-of-network care can cost much more, and “we accept your insurance” is not the same as in-network. See [what to ask about insurance](/blog/dentist-accepts-insurance-vs-in-network).\n4. **Is the office accepting new patients?** You can [filter to dentists accepting new patients](/dentists?accepting=true).",
      },
      {
        heading: "How do I know if a dentist is qualified?",
        body: "Every practicing dentist in the U.S. must hold a license from the dental board in the state where they work, and you can look that license up for free.\n\n5. **Is the dentist's license active, and is there any public discipline?** Search your state dental board's license lookup. Our guide on [how to verify a dentist's license and NPI](/blog/verify-dentist-license-npi) walks through it.\n6. **Does the dentist's NPI record match?** The National Provider Identifier is a federal ID number. It does not prove a license, but it is a useful identity cross-check. Listings in our directory show the dentist's NPI so you can compare.\n7. **Do you need a general dentist or a specialist?** Most people start with a general dentist, who refers out for complex root canals, gum disease, oral surgery or braces. See [the 12 dental specialties explained](/blog/types-of-dentists).",
      },
      {
        heading: "What questions should I ask a new dentist?",
        body: "The ADA suggests asking questions like these before you commit ([ADA MouthHealthy](https://www.mouthhealthy.org/dental-care/how-to-choose-a-dentist)):\n\n8. **How do you handle emergencies after hours?** A clear answer matters at 9 p.m. with a cracked tooth. Read [emergency dentist or ER?](/blog/emergency-dentist-vs-er) for what to do.\n9. **Will you explain how to prevent problems, not just treat them?**\n10. **Does your team understand my insurance, and do you offer payment plans?**\n11. **Will my medical and dental history be kept on file and reviewed?**\n12. **How do you help nervous patients?** If you have dental anxiety, say so. A good office will explain your options and go at your pace.",
      },
      {
        heading: "What happens at a first visit with a new dentist?",
        body: "A first visit usually includes a health history review, an exam of your teeth, gums and mouth, and often X-rays and a cleaning. It is also your chance to see whether the dentist explains what they find, why it matters and what your options are, and whether they respect your questions.",
      },
      {
        heading: "Where can I find a good dentist near me?",
        body: "The ADA suggests asking friends and family or your local dental society, or using a dentist search tool. If cost is a concern, your local health department or a dental school clinic can help ([ADA MouthHealthy](https://www.mouthhealthy.org/dental-care/how-to-choose-a-dentist)).\n\nYou can [search dentists by state](/dentists-by-state), browse [dentists in DC, Maryland and Virginia](/dmv-dentists), or filter by specialty, such as [pediatric dentistry](/dentists?specialty=Pediatric%20Dentistry).",
      },
      {
        heading: "Should I choose the dentist with the best reviews?",
        body: "Reviews help, but read them for patterns rather than star counts. Comments about clear explanations, honest pricing and on-time appointments say more than a single glowing or angry review. Pair reviews with the license check above.",
      },
      {
        heading: "Ready to compare?",
        body: "[Find a dentist near you](/dentists), shortlist two or three, and run through the 12 questions above before you book. This guide is general information, not medical advice.",
      },
      {
        heading: "Sources",
        body: "- [American Dental Association, MouthHealthy: How to choose a dentist](https://www.mouthhealthy.org/dental-care/how-to-choose-a-dentist)",
      },
    ],
  },
  {
    slug: "emergency-dentist-vs-er",
    title: "Emergency Dentist or ER? What to Do in a Dental Emergency",
    description:
      "Toothache, knocked-out tooth or swelling? Learn when to call a dentist, when to go to the ER, and the first-aid steps to take in the next hour.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 15, 2026",
    readTime: "6 min read",
    category: "Emergency Care",
    excerpt:
      "Most broken or knocked-out teeth need a dentist, not the ER. Swelling, fever, a possible broken jaw or bleeding that won't stop need the ER.",
    image: "/blog/images/urgent-dental-care-broken-tooth-hero.webp",
    imageAlt: "Patient holding her cheek in pain at a dental office front desk",
    imageCaption: "For most broken or knocked-out teeth, call a dentist first. Breathing or swallowing trouble means 911.",
    video: {
      youtubeId: "QzaWoES7gKs",
      title: "Video: what to do if a tooth gets knocked out",
      caption: "From the Australian Dental Association, on YouTube.",
    },
    faqs: [
      {
        question: "Can I go to the ER for a toothache?",
        answer:
          "Yes, especially with facial swelling or a fever, but the ER usually treats the pain and infection only. You will still need a dentist to fix the tooth itself.",
      },
      {
        question: "Is urgent care good for a dental emergency?",
        answer:
          "Urgent care can often help with pain, but it cannot repair teeth. For a broken or knocked-out tooth, call a dentist. For spreading swelling, fever or trouble breathing or swallowing, go to the ER or call 911.",
      },
      {
        question: "How long do I have to save a knocked-out tooth?",
        answer:
          "Act quickly. The best chance of saving a knocked-out adult tooth is getting it back into its socket, ideally within one hour.",
      },
      {
        question: "Is a chipped tooth an emergency?",
        answer:
          "A small, painless chip usually is not. A large break, or a chip with pain or bleeding, is worth a same-day call to your dentist.",
      },
    ],
    content: [
      {
        body: "For most dental emergencies, such as a knocked-out, broken or badly cracked tooth, call a dentist first, because dentists can repair teeth and emergency rooms generally cannot. Go to the ER for facial swelling, a high fever, a suspected broken jaw or facial bone, or heavy bleeding that will not stop ([Cleveland Clinic](https://my.clevelandclinic.org/health/articles/11368--dental-emergencies-what-to-do); [University of Utah Health](https://healthcare.utah.edu/the-scope/health-library/all/2023/06/severe-toothache-er-or-not)). **If you have trouble breathing or swallowing, call 911.**\n\nThis article is general information, not medical advice.",
      },
      {
        heading: "What counts as a dental emergency?",
        body: "Cleveland Clinic describes a dental emergency as a dental problem that needs immediate attention ([Cleveland Clinic](https://my.clevelandclinic.org/health/articles/11368--dental-emergencies-what-to-do)).\n\n| Usually urgent (call a dentist today) | Usually not urgent (book a visit soon) |\n|---|---|\n| Severe toothache | Dull, mild toothache |\n| Knocked-out or loosened adult tooth | Small chip with no pain |\n| Badly cracked or broken tooth | Broken braces wire you can cover |\n| Dental abscess (infection) | Minor cut that stops bleeding |\n| Lost filling or crown with pain | Lost filling with no pain |",
      },
      {
        heading: "When should I go to the ER instead of a dentist?",
        body: "Go to the emergency room if you have:\n\n- **Facial swelling or a high fever,** which can mean an infection is spreading beyond the tooth ([University of Utah Health](https://healthcare.utah.edu/the-scope/health-library/all/2023/06/severe-toothache-er-or-not)).\n- **A possible broken jaw or facial bone,** for example after a fall or car accident ([Cleveland Clinic](https://my.clevelandclinic.org/health/articles/11368--dental-emergencies-what-to-do)).\n- **Bleeding that will not stop** with firm pressure.\n- **Trouble breathing or swallowing.** Call 911.",
      },
      {
        heading: "Can the ER fix a toothache?",
        body: "Usually not for good. ER teams can treat pain and infection, but they generally do not do fillings, crowns or root canals, so you will still need a dentist afterward ([Cleveland Clinic](https://my.clevelandclinic.org/health/articles/11368--dental-emergencies-what-to-do); [University of Utah Health](https://healthcare.utah.edu/the-scope/health-library/all/2023/06/severe-toothache-er-or-not)).",
      },
      {
        heading: "What should I do if a tooth gets knocked out?",
        body: "Act fast: a dentist has the best chance of saving a knocked-out adult tooth when it is back in the socket within about one hour ([Cleveland Clinic](https://my.clevelandclinic.org/health/articles/11368--dental-emergencies-what-to-do)).\n\n1. Pick up the tooth by the crown (the white part), not the root.\n2. Rinse it gently. Do not scrub it.\n3. Try to put it back in the socket and hold it there. Never force it.\n4. If it will not go back, keep it in milk or salted water.\n5. Call a dentist right away.",
      },
      {
        heading: "What should I do for a broken tooth or a bad toothache?",
        body: "- **Broken tooth:** Save the pieces, rinse with warm water, press gauze on any bleeding for about 10 minutes, and hold a cold compress to your cheek.\n- **Toothache:** Rinse with warm water, floss gently to remove trapped food, and use a cold compress if your face is swollen. Do not put aspirin on your gums, because it can burn the tissue.\n- **Abscess:** See a dentist as soon as possible. Until then, rinsing with mild salt water may ease discomfort.\n\nAll of these steps follow [Cleveland Clinic's guidance](https://my.clevelandclinic.org/health/articles/11368--dental-emergencies-what-to-do). For more situations, see [what to do in a dental emergency](/blog/what-to-do-dental-emergency).",
      },
      {
        heading: "How do I find an emergency dentist near me?",
        body: "Call your regular dentist first; many offices have an after-hours number or message. If you do not have a dentist, [search dentists near you](/dentists) and call to ask about same-day emergency visits. Our guide to [finding an emergency dentist near you](/blog/emergency-dentist-near-me) has more tips.",
      },
      {
        heading: "How can I be ready before a dental emergency happens?",
        body: "- Save your dentist's after-hours number in your phone.\n- Ask your dentist how they handle emergencies at your next visit.\n- Keep gauze, a small container with a lid and a cold pack at home, especially if your children play contact sports.",
      },
      {
        heading: "Sources",
        body: "- [Cleveland Clinic, Dental emergencies: what to do](https://my.clevelandclinic.org/health/articles/11368--dental-emergencies-what-to-do)\n- [University of Utah Health, Severe toothache: ER or not?](https://healthcare.utah.edu/the-scope/health-library/all/2023/06/severe-toothache-er-or-not)",
      },
    ],
  },
  {
    slug: "types-of-dentists",
    title: "Types of Dentists: The 12 Dental Specialties Explained",
    description:
      "Endodontist, periodontist or oral surgeon? See what each of the 12 recognized dental specialties treats and when to see a specialist instead.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 15, 2026",
    readTime: "6 min read",
    category: "Patient Guides",
    excerpt:
      "There are 12 recognized dental specialties. Here is what each one treats, and when you might need a specialist instead of a general dentist.",
    image: "/blog/images/orthodontics-invisalign-braces-hero.webp",
    imageAlt: "Dental specialist explaining a treatment plan to a teenager and parent",
    imageCaption: "Most people start with a general dentist and are referred to a specialist when they need focused care.",
    faqs: [
      {
        question: "How many dental specialties are there?",
        answer:
          "Twelve are recognized in the U.S. by the National Commission on Recognition of Dental Specialties and Certifying Boards.",
      },
      {
        question: "Is a cosmetic dentist a specialist?",
        answer:
          "No. Cosmetic dentistry is not one of the 12 recognized specialties. Cosmetic work is usually done by general dentists or prosthodontists.",
      },
      {
        question: "Who does root canals, a dentist or an endodontist?",
        answer:
          "Both can. General dentists do many root canals and often refer harder cases to an endodontist.",
      },
      {
        question: "Who places dental implants?",
        answer:
          "Oral surgeons, periodontists and prosthodontists often do, and some general dentists do too. Ask about their training and how many implants they place.",
      },
    ],
    content: [
      {
        body: "There are 12 dental specialties recognized in the U.S., from endodontics (root canals) to orthodontics (braces) to oral and maxillofacial surgery ([National Commission on Recognition of Dental Specialties and Certifying Boards](https://ncrdscb.ada.org/recognized-dental-specialties)). Most people see a general dentist for checkups, cleanings and fillings, and are referred to a specialist when they need focused care.",
      },
      {
        heading: "What is the difference between a general dentist and a specialist?",
        body: "A general dentist handles everyday care: exams, cleanings, fillings, many crowns and simple extractions. A specialist completes additional years of training after dental school in one area. Your general dentist usually tells you when you need one, but some specialists, such as orthodontists and pediatric dentists, commonly see patients directly.",
      },
      {
        heading: "What are the 12 dental specialties?",
        body: "| Specialty | What they focus on | You might see one for |\n|---|---|---|\n| Endodontics | The pulp inside the tooth and the tissue around the roots | Root canals, severe tooth pain |\n| Periodontics | Gums and the tissues that support teeth | Gum disease, gum grafts, some implants |\n| Orthodontics and Dentofacial Orthopedics | Bite and jaw alignment | Braces, clear aligners |\n| Pediatric Dentistry | Infants through teens, including children with special health care needs | A child's checkups and treatment |\n| Oral and Maxillofacial Surgery | Surgery of the mouth, jaws and face | Wisdom teeth, jaw surgery, complex extractions |\n| Prosthodontics | Restoring and replacing teeth | Dentures, bridges, implant crowns |\n| Dental Anesthesiology | Managing pain and anxiety during procedures | Sedation for complex care or severe anxiety |\n| Oral Medicine | Oral care for medically complex patients | Mouth problems linked to other health conditions |\n| Orofacial Pain | Pain in the jaw, mouth, face, head and neck | Ongoing jaw pain (TMJ-type problems) |\n| Oral and Maxillofacial Pathology | Diagnosing diseases of the mouth and jaws | Unusual sores or growths |\n| Oral and Maxillofacial Radiology | Producing and reading images of the mouth and jaws | Specialized scans your dentist orders |\n| Dental Public Health | Preventing dental disease in communities | Community and school programs |\n\nDefinitions summarized from the [National Commission on Recognition of Dental Specialties and Certifying Boards](https://ncrdscb.ada.org/recognized-dental-specialties).",
      },
      {
        heading: "What does an endodontist do?",
        body: "An endodontist treats the inside of the tooth (the pulp) and the tissue around the roots. Root canal treatment is their most common procedure. [Find an endodontist](/dentists?specialty=Endodontics).",
      },
      {
        heading: "Endodontist vs. periodontist: what is the difference?",
        body: "An endodontist works inside the tooth; a periodontist works on the gums and bone around the tooth. A deep toothache usually points to an endodontist, while bleeding or receding gums point to a periodontist. [Find a periodontist](/dentists?specialty=Periodontics). For more on gums, see [signs of gum disease](/blog/gum-disease-signs-treatment).",
      },
      {
        heading: "When should I see an oral surgeon instead of a dentist?",
        body: "Oral and maxillofacial surgeons handle surgery of the mouth, jaws and face, such as removing impacted wisdom teeth or treating jaw injuries. Your dentist will refer you if an extraction is complex. [Find an oral surgeon](/dentists?specialty=Oral%20Surgery), or read our [wisdom teeth removal guide](/blog/wisdom-teeth-removal-guide).",
      },
      {
        heading: "What does a prosthodontist do?",
        body: "A prosthodontist specializes in restoring and replacing teeth with dentures, bridges, crowns and implant-supported teeth. [Find a prosthodontist](/dentists?specialty=Prosthodontics), or compare [dental implants and dentures](/blog/dental-implants-vs-dentures).",
      },
      {
        heading: "Does my child need a pediatric dentist?",
        body: "Not always, since many family dentists see children. Pediatric dentists train specifically in care for infants through teens, including children with special health care needs, which can help with young or anxious children. [Find a pediatric dentist](/dentists?specialty=Pediatric%20Dentistry), and see what to expect at a [child's first dental visit](/blog/children-first-dental-visit).",
      },
      {
        heading: "Do I need a referral to see a dental specialist?",
        body: "It depends on the specialist and your insurance. Orthodontists and pediatric dentists commonly accept patients directly. For other specialists, some dental plans require a referral from your general dentist to cover the visit, so check with your plan first.",
      },
      {
        heading: "Find the right kind of dentist",
        body: "Know what kind of care you need? [Browse dentists by specialty](/dentists?specialty=General%20Dentistry) or [find a dentist near you](/dentists). Not sure where to start? Read [how to choose a dentist](/blog/how-to-choose-a-dentist).",
      },
      {
        heading: "Sources",
        body: "- [National Commission on Recognition of Dental Specialties and Certifying Boards, Recognized dental specialties](https://ncrdscb.ada.org/recognized-dental-specialties)",
      },
    ],
  },
  {
    slug: "dental-office-missed-calls",
    title: "Missed Calls at Your Dental Office: What They Cost and How to Catch Every New Patient",
    seoTitle: "Dental Office Missed Calls: Cost and How to Fix It",
    description:
      "The ADA says some practices lose 30 to 50% of first contacts. Learn how to measure your missed calls, estimate what they cost, and cover after-hours calls.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 15, 2026",
    readTime: "7 min read",
    category: "Practice Operations",
    excerpt:
      "Measure one month of new-patient calls, estimate the cost with your own numbers, then cover the calls nobody can answer.",
    image: "/blog/images/hero-06-ai-receptionist-dental-practices.webp",
    imageAlt: "Dental receptionist talking with a patient at the front desk beside the office phone",
    imageCaption: "Count every new-patient call for a month before you decide how to fix call handling.",
    faqs: [
      {
        question: "What is a good missed-call rate for a dental office?",
        answer:
          "The ADA suggests that losing more than 20% of new-patient contacts is a sign that call handling needs work.",
      },
      {
        question: "Should a dental office answer calls after hours?",
        answer:
          "At least route them somewhere useful: an on-call number for emergencies and a way to capture new-patient requests, so callers do not move on to the next office.",
      },
      {
        question: "Is a missed-call text allowed under HIPAA?",
        answer:
          "A short reply such as asking how you can help shares no health information. Keep clinical details out of texts unless the patient has agreed to receive them, and follow your own compliance adviser's guidance.",
      },
      {
        question: "How quickly should we call back a missed caller?",
        answer:
          "As fast as you can, ideally within minutes. The ADA recommends a prompt callback after a missed-call text.",
      },
    ],
    content: [
      {
        body: "Missed and mishandled calls are one of the most common ways dental practices lose new patients. The American Dental Association says some practices lose as many as 30 to 50% of initial contacts, and suggests that losing more than 20% points to a need for better call handling ([ADA](https://ada.org/resources/practice/practice-management/marketing_inquiriesprospectivepatients)). The fix starts with measuring your own rate for one month, then covering the calls nobody can answer.",
      },
      {
        heading: "How many calls does a dental office miss?",
        body: "No independent, peer-reviewed study measures this across U.S. practices. Call-tracking and answering vendors report that roughly a third of calls go unanswered, with figures of about 30 to 38% ([Dental Economics](https://www.dentaleconomics.com/practice/article/55385634/the-economics-of-missed-calls-quantifying-revenue-loss-in-dental-practices); [Oral Health Group](https://www.oralhealthgroup.com/blogs/what-after-hours-calls-really-cost-a-solo-dental-practice/)). Both articles were written by people who sell call solutions, so treat the numbers as estimates and measure your own.",
      },
      {
        heading: "How do I measure my practice's missed-call rate?",
        body: "The ADA suggests a simple one-month count ([ADA](https://ada.org/resources/practice/practice-management/marketing_inquiriesprospectivepatients)):\n\n1. Have the front desk log every new-patient call for one month.\n2. Count how many of those callers booked a visit.\n3. Compare the two. If more than 20% did not book, look at call handling.\n\nAdd your phone system's report of unanswered and after-hours calls, since those callers never reach the log.",
      },
      {
        heading: "How much do missed calls cost a dental practice?",
        body: "Use your own numbers. Here is a worked example with made-up figures:\n\n| Step | Example |\n|---|---|\n| New-patient calls missed per month | 20 |\n| Share who would have booked if answered | 50% |\n| New patients lost per month | 10 |\n| Your average first-year value of a new patient | $900 |\n| Estimated first-year revenue lost per month | $9,000 |\n\nSwap in your own call counts and patient value. For a related number, try the free [Dental Cancellation Loss Calculator](/tools/dental-cancellation-loss-calculator).",
      },
      {
        heading: "Why do patients hang up instead of leaving a voicemail?",
        body: "Many callers, especially new patients comparing offices, simply call the next practice on their list. That is why the ADA recommends sending a missed-call text and calling back promptly ([ADA](https://ada.org/resources/practice/practice-management/marketing_inquiriesprospectivepatients)). Texts do not reach landlines, so keep the callback step too.",
      },
      {
        heading: "How can a dental office stop missing calls?",
        body: "- **Train everyone who answers the phone.** The ADA recommends role-playing common calls and reviewing recorded calls in team meetings; some states require consent to record.\n- **Send missed-call texts within minutes** and call back the same day.\n- **Set up overflow** so calls do not ring out when the desk is busy, and cover lunch breaks.\n- **Cover after-hours calls** with an on-call number, an answering service or an AI receptionist. Our [AI receptionist buyer guide](/blog/ai-receptionist-for-dental-practices-buyer-guide) shows how to evaluate one from your own call logs.\n- **Make booking easy online,** and keep your hours and phone number correct on your directory listing and [Google Business Profile](/for-dentists/google-business-profile-strategy).\n\nMissed calls and missed appointments often share a cause, so see also [how to reduce dental no-shows](/blog/reduce-dental-no-shows).",
      },
      {
        heading: "Make sure patients can reach you",
        body: "Count your missed calls this month. Then check that patients find the right number: [claim your free listing](/claim) so your hours and phone number are correct where patients search.",
      },
      {
        heading: "Sources",
        body: "- [American Dental Association, Marketing: inquiries from prospective patients](https://ada.org/resources/practice/practice-management/marketing_inquiriesprospectivepatients)\n- [Dental Economics, The economics of missed calls](https://www.dentaleconomics.com/practice/article/55385634/the-economics-of-missed-calls-quantifying-revenue-loss-in-dental-practices) (vendor-authored)\n- [Oral Health Group, What after-hours calls really cost a solo dental practice](https://www.oralhealthgroup.com/blogs/what-after-hours-calls-really-cost-a-solo-dental-practice/) (vendor-authored)",
      },
    ],
  },
  {
    slug: "hipaa-ai-dental-practice",
    title: "Using AI in a Dental Practice Safely: HIPAA, BAAs and Your Practice Software",
    seoTitle: "Using AI in a Dental Practice Safely: HIPAA and BAAs",
    description:
      "Thinking about AI for your dental office? Learn when a vendor needs a BAA, what HIPAA's risk analysis means for AI, and 8 checks before connecting it.",
    author: "UsDentistsDirectory Editorial Team",
    date: "December 15, 2026",
    readTime: "8 min read",
    category: "Dental Technology",
    excerpt:
      "Use AI safely with three basics: a signed BAA, an updated HIPAA risk analysis, and a person who reviews what the AI sends to patients.",
    image: "/blog/images/hero-05-ai-employees-dental-practices.webp",
    imageAlt: "Dental office team working at computers in a shared front office",
    imageCaption: "Start with administrative tasks where a person checks the result before it reaches a patient.",
    video: {
      youtubeId: "hxfxhokzKEU",
      title: "Video: HHS on the HIPAA Security Rule risk analysis",
      caption: "Webinar from the HHS Office for Civil Rights (May 2024, about one hour), on YouTube.",
    },
    faqs: [
      {
        question: "Is ChatGPT HIPAA compliant for dental offices?",
        answer:
          "A general consumer chatbot account without a signed business associate agreement should not be used with patient information. Some AI vendors offer business plans with a BAA; check the terms before any protected health information is shared.",
      },
      {
        question: "Do I need patient consent to use an AI receptionist?",
        answer:
          "HIPAA generally allows business associates to help with operations under a BAA, but call recording consent rules vary by state. Check your state's rules and tell callers when calls are recorded.",
      },
      {
        question: "Who is responsible if an AI vendor has a breach?",
        answer:
          "The vendor must report incidents to you under the BAA, and your practice still has its own duties to respond and notify. Your BAA and risk analysis should cover this.",
      },
      {
        question: "Can AI write to my practice management system?",
        answer:
          "Some tools can. Start with read-only access or requests that staff confirm, then widen access once you trust the results.",
      },
    ],
    content: [
      {
        body: "A dental practice can use AI safely when three things are true: any vendor that handles patient information has signed a business associate agreement (BAA), the practice has included the tool in its HIPAA risk analysis, and a person reviews what the AI sends to patients. Under HIPAA, a vendor that creates, receives, keeps or sends protected health information for your practice is a business associate, and you need written assurances before sharing that information ([HHS](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/)).\n\nThis article is general information, not legal advice. Talk to your compliance adviser about your practice.",
      },
      {
        heading: "Does an AI vendor need a business associate agreement?",
        body: "Yes, if it handles protected health information (PHI) on your behalf, such as call recordings, appointment requests or anything pulled from your practice management system. HHS says the agreement must set out how the vendor may use and disclose PHI, bar other uses, and require the vendor to report security incidents and breaches ([HHS](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/)).\n\nA general chatbot account that has not signed a BAA with you should not be used with patient names, charts or other PHI.",
      },
      {
        heading: "What does HIPAA's risk analysis mean for AI tools?",
        body: "The HIPAA Security Rule requires a risk analysis of how your practice handles electronic PHI. Adding an AI tool changes where data goes, so update the analysis: what data the tool sees, where it is stored, who can access it, and what happens if it is breached. The HHS Office for Civil Rights webinar on this page explains the requirement.",
      },
      {
        heading: "What does the ADA say about AI in dentistry?",
        body: "In a February 2026 letter to HHS, the ADA said AI adoption is uneven, especially in small and mid-sized practices, and that dentists and dental teams should be able to rely on technology vendors to deliver secure, compliant systems by default ([ADA News](https://adanews.ada.org/ada-news/2026/february/ada-responds-to-hhs-request-for-information-on-ai-adoption-in-dentistry/)). The ADA also publishes standards and reports on AI in dentistry, mostly about image analysis ([ADA](https://www.ada.org/resources/practice/dental-standards/artificial-intelligence-in-dentistry)).",
      },
      {
        heading: "What should I check before connecting AI to my practice management software?",
        body: "Whether you use Dentrix, Eaglesoft, Open Dental or another system, check these eight things first:\n\n1. **Signed BAA** before any patient data flows.\n2. **Least access:** the tool reads and writes only what its job needs, for example open appointment slots, not full charts.\n3. **How it connects:** ask whether it uses an integration your software vendor supports, and confirm the connection is live for practices like yours, not planned.\n4. **Write-back rules:** decide whether it may book directly or only send requests for staff to confirm.\n5. **Audit trail:** you can see what it read, wrote and sent, and when.\n6. **Human approval:** a named person approves scripts and patient messages before they go live.\n7. **Off switch:** you can turn it off or roll it back the same day.\n8. **Data retention:** how long recordings and transcripts are kept, and how they are deleted.",
      },
      {
        heading: "Which dental office tasks are safest to start with?",
        body: "Start with administrative work where a person checks the result before it reaches a patient:\n\n- After-hours and overflow call answering\n- Drafting appointment reminders and follow-up messages\n- Summarizing voicemails and call notes for the front desk\n\nLeave diagnosis and treatment decisions to your clinicians. For help comparing vendors, see our [AI receptionist buyer guide](/blog/ai-receptionist-for-dental-practices-buyer-guide) and [what AI employees can and cannot do](/blog/ai-employees-for-dental-practices).",
      },
      {
        heading: "Start with what patients see",
        body: "Before adding AI, make sure patients find accurate details about your practice. [Claim your free listing](/claim) and keep your hours, phone number and services current.",
      },
      {
        heading: "Sources",
        body: "- [U.S. Department of Health and Human Services, Business associates](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/)\n- [ADA News, ADA responds to HHS request for information on AI adoption in dentistry (February 2026)](https://adanews.ada.org/ada-news/2026/february/ada-responds-to-hhs-request-for-information-on-ai-adoption-in-dentistry/)\n- [American Dental Association, Artificial intelligence in dentistry](https://www.ada.org/resources/practice/dental-standards/artificial-intelligence-in-dentistry)\n- [HHS Office for Civil Rights, HIPAA Security Rule risk analysis webinar (YouTube)](https://www.youtube.com/watch?v=hxfxhokzKEU)",
      },
    ],
  },
];
