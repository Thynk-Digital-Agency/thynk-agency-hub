import type { Lang } from "./site-v14";

/**
 * Careers (17/10/2026, Mike): open applications. No open position is shown unless one really exists
 * (Mike 17/10: no «fake» roles). 09/11/2026: the first real role is open (Content Creation & Social Media Management). We reply to every applicant, whether or not we move forward.
 * The CV (PDF) and the phone number are required (Mike 17/10); portfolio and LinkedIn links are optional.
 * Applications: our database (public.career_applications) + CV in the private bucket «career-cvs»
 * + HubSpot for the email notification. Kept 12 months (privacy policy).
 * Page: src/components/thynk14/careers.tsx · sending: src/lib/career-applications.ts.
 */

/**
 * 26/11/2026 (Mike): the Social Media Storyteller role is filled. `false` hides the role block, takes it out of
 * the form's AREA list and turns ?role=… (the old LinkedIn link) into a short «filled» note. Back to `true`
 * (with new `role` copy) the next time a real role opens.
 * 21/12/2026 (Mike): open again, for the Videographer & Video Editor role.
 */
export const ROLE_OPEN = true;

export type Engagement = "freelance" | "part-time" | "full-time";

/** the CV limit, the same as the bucket's (10 MB, PDF only — raised from 5 MB, Mike 17/10) */
export const CV_MAX_BYTES = 10 * 1024 * 1024;

const en = {
  head: {
    label: "Careers",
    title: "Careers",
    lead: "We have an open role for a Videographer & Video Editor. We also welcome applications in the areas below.",
  },
  filled: "The Social Media Storyteller role has been filled. Thank you to everyone who applied. You can still send us an application below.",
  areasLabel: "Who we work with",
  /** Mike 17/10: these six, in this order */
  areas: ["Performance marketing", "Social media management", "Design", "Video editing", "Web development", "AI automation"],
  areasNote: "Freelance, part-time or full-time. Choose your area in the form below.",
  /**
   * 21/12/2026 (Mike): open role Videographer & Video Editor. Ioannina (ideally), hybrid: editing from anywhere,
   * shoots at clients' locations. Part/full-time not shown. No pay range (range shared before the interview).
   * Own equipment is not asked for in the ad (Mike: good content can come from a good phone). Travel costs for
   * shoots outside Ioannina are covered. LinkedIn and posts link to /el/careers?role=video: that pre-selects this role.
   * When the role closes: ROLE_OPEN = false and update `filled`.
   */
  role: {
    label: "Open role",
    badge: "Open · accepting applications",
    title: "Videographer & Video Editor",
    meta: "Ioannina · Hybrid (editing from anywhere, shoots at our clients' locations)",
    text: "Thynk is a digital agency based in Ioannina. We work with businesses in Epirus and across Greece on advertising, social media and automation, aiming for results that show in the numbers.\n\nWe're looking for a Videographer & Video Editor, ideally based in Ioannina, to take on video production for our clients from the shoot to final delivery. You'll be a good fit if you have experience in both shooting and editing, know what content needs to work on Instagram, TikTok and Facebook, can turn a brief into a concrete shot plan, and want to grow in video for brands and advertising.",
    doLabel: "What you'll do",
    tasks: [
      "Shoot at our clients' locations in Ioannina, Metsovo, Zagori and the wider area",
      "Edit short-form video for Instagram, TikTok and Facebook (9:16, subtitles, pace, music)",
      "Produce video for ad campaigns, in variations for testing",
      "Cover events and presentations",
      "Prepare shoots (shot list, coordination with the client) and keep the footage organised",
    ],
    alsoLabel: "How we work",
    also: [
      "Every project starts with a brief, so before the shoot you know what the client needs and why",
      "Every video goes through an internal check before it reaches the client",
      "Every video has a goal, and we look at the numbers to see if it got there",
      "We speak plainly: if something won't work, we say so, and we expect the same from you",
    ],
    needLabel: "What we're looking for",
    need: [
      "A portfolio or showreel with your work in both shooting and editing",
      "Premiere Pro, DaVinci Resolve, CapCut or similar",
      "Comfort with camera, phone, sound and lighting",
      "Ideally based in Ioannina or nearby",
      "A driving licence and the ability to travel by car to shoots",
      "Very good Greek, as shoots and subtitles are mostly in Greek",
      "Working independently, reliability with deadlines and attention to detail",
    ],
    niceLabel: "Nice to have",
    nice: [
      "Agency or client-facing experience",
      "Basic colour grading and motion graphics",
      "Drone shooting (with the required licence)",
      "Writing scripts for short videos",
    ],
    offerLabel: "What we offer",
    offer: [
      "Pay in line with your experience. We share the range with you before the interview.",
      "Hybrid work: editing from wherever suits you, shoots at our clients' locations",
      "Travel costs covered for shoots outside Ioannina",
      "A real role from day one, with a say in creative decisions",
      "Clients across sectors, from hospitality and food to events",
      "A pleasant working environment, team nights and room to grow in a team that is growing",
    ],
    button: "Apply for this role",
    /** the choice in the form's AREA list; stored in English */
    option: "Open role: Videographer & Video Editor",
  },
  side: {
    title: "Apply",
    text: "We read every application and reply to everyone, whether or not we move forward.",
    steps: ["You send your application", "We read it and reply to you, whatever the answer", "If there's a fit, we arrange a conversation"],
    mail: "Prefer email? Send your CV to",
  },
  form: {
    title: "Your application",
    lead: "Attach your CV as a PDF. A portfolio or your LinkedIn profile helps us get to know your work.",
    // labels are written in capitals in the copy (no CSS uppercase; Greek capitals have no accents)
    first: { label: "FIRST NAME", placeholder: "Your first name", error: "Please enter your first name." },
    last: { label: "LAST NAME", placeholder: "Your last name", error: "Please enter your last name." },
    email: { label: "EMAIL", placeholder: "name@example.com", error: "Please enter a valid email." },
    phone: { label: "PHONE", placeholder: "+30 …", error: "Please enter a valid phone number." },
    area: { label: "AREA", placeholder: "Choose an area", error: "Please choose an area.", other: "Other" },
    engagement: {
      label: "TYPE OF COLLABORATION",
      error: "Please choose one option.",
      options: { freelance: "Freelance", "part-time": "Part-time", "full-time": "Full-time" } as Record<Engagement, string>,
    },
    portfolio: { label: "PORTFOLIO", placeholder: "https://…", error: "Please enter a full link, starting with https://" },
    linkedin: { label: "LINKEDIN", placeholder: "https://www.linkedin.com/in/…", error: "Please enter a full link, starting with https://" },
    cv: {
      label: "CV (PDF)",
      choose: "Choose a PDF",
      hint: "Up to 10 MB",
      remove: "Remove",
      errorType: "Please choose a PDF file.",
      errorSize: "The file is larger than 10 MB.",
      required: "Please attach your CV as a PDF.",
    },
    message: { label: "A FEW WORDS ABOUT YOU", placeholder: "What you do, and what you would like to work on with us" },
    optional: "optional",
    consentA: "I agree that Thynk keeps my application for up to 12 months in order to consider a possible collaboration, as described in the",
    consentLink: "Privacy Policy",
    consentB: ".",
    consentError: "Please accept the Privacy Policy so we can review your application.",
    submit: "Send application",
    sending: "Sending…",
    sent: "Thank you, we've received your application. We'll read it and reply to you, whatever the answer.",
    error: "Something went wrong and your application wasn't sent. Please try again, or email it to hello@thynkagency.gr.",
    trap: "Leave this field empty",
  },
};

type CareersCopy = typeof en;

const el: CareersCopy = {
  head: {
    label: "Καριέρα",
    title: "Careers",
    lead: "Έχουμε ανοιχτή θέση για Videographer & Video Editor. Δεχόμαστε επίσης αιτήσεις συνεργασίας στους παρακάτω τομείς.",
  },
  filled: "Η θέση Social Media Storyteller έχει καλυφθεί. Ευχαριστούμε όλους όσοι έκαναν αίτηση. Μπορείτε να μας στείλετε αίτηση συνεργασίας παρακάτω.",
  areasLabel: "Τομείς συνεργασίας",
  areas: ["Performance marketing", "Social media management", "Design", "Video editing", "Web development", "AI automation"],
  areasNote: "Freelance, μερική ή πλήρης απασχόληση. Επιλέξτε τον τομέα σας στη φόρμα παρακάτω.",
  role: {
    label: "Ανοιχτή θέση",
    badge: "Ανοιχτή · δεχόμαστε αιτήσεις",
    title: "Videographer & Video Editor",
    meta: "Ιωάννινα · Υβριδική εργασία (μοντάζ από όπου σας βολεύει, γυρίσματα στους πελάτες)",
    text: "Η Thynk είναι digital agency με έδρα τα Ιωάννινα. Συνεργαζόμαστε με επιχειρήσεις στην Ήπειρο και σε όλη την Ελλάδα σε διαφήμιση, social media και αυτοματισμούς, με στόχο αποτελέσματα που φαίνονται στα νούμερα.\n\nΑναζητούμε Videographer & Video Editor, ιδανικά με έδρα τα Ιωάννινα, για να αναλάβει την παραγωγή βίντεο για τους πελάτες μας από το γύρισμα μέχρι την τελική παράδοση. Θα ταιριάξει κάποιος με εμπειρία και στη λήψη και στο μοντάζ, που γνωρίζει τις απαιτήσεις του περιεχομένου σε Instagram, TikTok και Facebook, μετατρέπει ένα brief σε συγκεκριμένο πλάνο γυρίσματος και θέλει να εξελιχθεί στο βίντεο για brands και διαφήμιση.",
    doLabel: "Τι θα κάνετε",
    tasks: [
      "Γυρίσματα στους χώρους των πελατών μας στα Ιωάννινα, στο Μέτσοβο, στο Ζαγόρι και στη γύρω περιοχή",
      "Μοντάζ short-form βίντεο για Instagram, TikTok και Facebook (9:16, υπότιτλοι, ρυθμός, μουσική)",
      "Βίντεο για διαφημιστικές καμπάνιες, σε παραλλαγές για τεστ",
      "Κάλυψη εκδηλώσεων και παρουσιάσεων",
      "Προετοιμασία γυρισμάτων (shot list, συνεννόηση με τον πελάτη) και οργάνωση του υλικού",
    ],
    alsoLabel: "Πώς δουλεύουμε",
    also: [
      "Κάθε project ξεκινά με brief, ώστε πριν από το γύρισμα να ξέρετε τι χρειάζεται ο πελάτης και γιατί",
      "Κάθε βίντεο περνάει εσωτερικό έλεγχο πριν φτάσει στον πελάτη",
      "Κάθε βίντεο έχει στόχο, και βλέπουμε στα νούμερα αν τον πέτυχε",
      "Μιλάμε ευθέως: αν κάτι δεν θα δουλέψει, το λέμε, και περιμένουμε το ίδιο από εσάς",
    ],
    needLabel: "Τι ζητάμε",
    need: [
      "Portfolio ή showreel με δουλειά σας και στη λήψη και στο μοντάζ",
      "Premiere Pro, DaVinci Resolve, CapCut ή κάτι αντίστοιχο",
      "Άνεση με κάμερα, κινητό, ήχο και φωτισμό",
      "Ιδανικά κατοικία στα Ιωάννινα ή κοντά",
      "Δίπλωμα οδήγησης και δυνατότητα μετακίνησης με αυτοκίνητο για γυρίσματα",
      "Πολύ καλά ελληνικά, γιατί τα γυρίσματα και οι υπότιτλοι είναι κυρίως στα ελληνικά",
      "Αυτονομία, συνέπεια στις προθεσμίες και προσοχή στη λεπτομέρεια",
    ],
    niceLabel: "Επιθυμητά (αλλά όχι απαραίτητα)",
    nice: [
      "Εμπειρία σε agency ή με πελάτες",
      "Βασικό color grading και motion graphics",
      "Λήψεις με drone (με την απαραίτητη άδεια)",
      "Γραφή σεναρίου για σύντομα βίντεο",
    ],
    offerLabel: "Τι προσφέρουμε",
    offer: [
      "Αμοιβή ανάλογη με την εμπειρία σας. Το εύρος της σας το γνωστοποιούμε πριν από τη συνέντευξη.",
      "Υβριδική εργασία: μοντάζ από όπου σας βολεύει, γυρίσματα στους χώρους των πελατών",
      "Κάλυψη εξόδων μετακίνησης για γυρίσματα εκτός Ιωαννίνων",
      "Πραγματικό ρόλο από την πρώτη μέρα, με λόγο στις δημιουργικές αποφάσεις",
      "Πελάτες από διαφορετικούς κλάδους, από τη φιλοξενία και την εστίαση μέχρι τις εκδηλώσεις",
      "Ευχάριστο περιβάλλον, team nights και περιθώρια εξέλιξης σε μια ομάδα που μεγαλώνει",
    ],
    button: "Κάντε αίτηση για τη θέση",
    option: "Ανοιχτή θέση: Videographer & Video Editor",
  },
  side: {
    title: "Αίτηση",
    text: "Διαβάζουμε κάθε αίτηση και απαντάμε σε όλους, είτε προχωρήσουμε είτε όχι.",
    steps: ["Στέλνετε την αίτησή σας", "Τη διαβάζουμε και σας απαντάμε, όποια κι αν είναι η απάντηση", "Αν ταιριάζουμε, κανονίζουμε μια συζήτηση"],
    mail: "Προτιμάτε email; Στείλτε το βιογραφικό σας στο",
  },
  form: {
    title: "Η αίτησή σας",
    lead: "Επισυνάψτε το βιογραφικό σας σε PDF. Ένα portfolio ή το προφίλ σας στο LinkedIn μάς βοηθά να γνωρίσουμε τη δουλειά σας.",
    first: { label: "ΟΝΟΜΑ", placeholder: "Το όνομά σας", error: "Συμπληρώστε το όνομά σας." },
    last: { label: "ΕΠΩΝΥΜΟ", placeholder: "Το επώνυμό σας", error: "Συμπληρώστε το επώνυμό σας." },
    email: { label: "EMAIL", placeholder: "name@example.com", error: "Συμπληρώστε ένα έγκυρο email." },
    phone: { label: "ΤΗΛΕΦΩΝΟ", placeholder: "69…", error: "Συμπληρώστε ένα έγκυρο τηλέφωνο." },
    area: { label: "ΤΟΜΕΑΣ", placeholder: "Επιλέξτε τομέα", error: "Επιλέξτε τομέα.", other: "Άλλο" },
    engagement: {
      label: "ΜΟΡΦΗ ΣΥΝΕΡΓΑΣΙΑΣ",
      error: "Επιλέξτε μία από τις επιλογές.",
      options: { freelance: "Freelance", "part-time": "Μερική απασχόληση", "full-time": "Πλήρης απασχόληση" },
    },
    portfolio: { label: "PORTFOLIO", placeholder: "https://…", error: "Συμπληρώστε ολόκληρο τον σύνδεσμο, που ξεκινά με https://" },
    linkedin: { label: "LINKEDIN", placeholder: "https://www.linkedin.com/in/…", error: "Συμπληρώστε ολόκληρο τον σύνδεσμο, που ξεκινά με https://" },
    cv: {
      label: "ΒΙΟΓΡΑΦΙΚΟ (PDF)",
      choose: "Επιλέξτε PDF",
      hint: "Έως 10 MB",
      remove: "Αφαίρεση",
      errorType: "Επιλέξτε αρχείο PDF.",
      errorSize: "Το αρχείο είναι μεγαλύτερο από 10 MB.",
      required: "Επισυνάψτε το βιογραφικό σας σε PDF.",
    },
    message: { label: "ΛΙΓΑ ΛΟΓΙΑ ΓΙΑ ΕΣΑΣ", placeholder: "Τι κάνετε και σε τι θα θέλατε να δουλέψουμε μαζί" },
    optional: "προαιρετικό",
    consentA: "Συμφωνώ να διατηρήσει η Thynk την αίτησή μου έως 12 μήνες, για να εξετάσει πιθανή συνεργασία, όπως περιγράφεται στην",
    consentLink: "Πολιτική Απορρήτου",
    consentB: ".",
    consentError: "Αποδεχτείτε την Πολιτική Απορρήτου, για να εξετάσουμε την αίτησή σας.",
    submit: "Αποστολή αίτησης",
    sending: "Αποστολή…",
    sent: "Ευχαριστούμε, λάβαμε την αίτησή σας. Θα τη διαβάσουμε και θα σας απαντήσουμε, όποια κι αν είναι η απάντηση.",
    error: "Κάτι πήγε στραβά και η αίτηση δεν στάλθηκε. Δοκιμάστε ξανά ή στείλτε τη στο hello@thynkagency.gr.",
    trap: "Αφήστε αυτό το πεδίο κενό",
  },
};

export const careersCopy: Record<Lang, CareersCopy> = { en, el };
