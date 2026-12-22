/* =====================================================================
   WORKSHOP CONTENT — edit this one file to update the whole website.
   ---------------------------------------------------------------------
   • Anything in [square brackets] is a placeholder. While
     `highlightPlaceholders` is true, placeholders are highlighted on the
     page so you can spot what still needs filling in. Set it to false
     before you announce the site.
   • To hide a whole section, set its entry in `sections` to false, or
     leave its list empty.
   • Text fields may contain simple HTML, e.g. <a href="...">a link</a>,
     <strong>bold</strong> or <em>italic</em>.
   • Dates: write them as "2027-02-12" (year-month-day) and the site will
     format them and grey out passed deadlines automatically. Any other
     text (e.g. "[TBA]") is shown as written. If a deadline is extended,
     put the old date in `was` and it is shown struck through.
   ===================================================================== */

window.WORKSHOP = {
  highlightPlaceholders: false,

  /* ---------- Basics ---------- */
  shortName: "Participatory Datasets",          // shown in the nav bar
  title: "Towards Participatory Dataset Development",
  tagline: "Who decides what goes into a dataset? Who gets asked, credited or paid, and who has a say once the data is out in the world? Join us at CHI 2027 to work out what it takes to build datasets <em>with</em> communities, not just <em>from</em> them.",
  conference: "ACM CHI 2027",
  conferenceUrl: "https://chi2027.acm.org/",
  dateText: "Workshop day TBA, May 10–14, 2027",
  location: "Pittsburgh, PA, USA",
  /* Banner picture, shown on the right of the title and fading into the
     page. Swap in any picture (at least 1600px wide) by uploading it to
     assets/img/ and changing the path. Keep the credit line if the
     picture's license asks for attribution. Delete heroImage for no picture. */
  heroImage: "assets/img/banner-connected-people.jpg",
  heroPosition: "center",   // which part of the picture to show, e.g. "center top"
  heroCredit: "Image: Jamillah Knowles &amp; Reset.Tech Australia / <a href=\"https://betterimagesofai.org\">Better Images of AI</a> / Detail from Connected People / <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>",
  /* ---------- Workshop paper (proposal) ----------
     Shown as a download button in the banner.
     To update the PDF: upload a new file to papers/ with the same name.
     Once you have a DOI, fill in `doi` (e.g. "10.1145/xxxxxxx.xxxxxxx").
     Set `file` to "" to hide the download. */
  paper: {
    file: "papers/workshop-proposal.pdf",
    label: "Workshop paper (PDF)",
    doi: "",
    citation: "Adriana Alvarado Garcia, Hanlin Li, Silvia Cazacu, Samantha Dalal, Siobhan Mackenzie Hall, Riya Sinha, and Michael Muller. 2027. Towards Participatory Dataset Development. In <em>Extended Abstracts of the 2027 CHI Conference on Human Factors in Computing Systems (CHI EA ’27)</em>, May 10–14, 2027, Pittsburgh, PA, USA. ACM."
  },

  primaryButton: { label: "Call for participation", href: "#call" },
  secondaryButton: { label: "Key dates", href: "#key-dates" },

  /* ---------- Colours (any CSS colour) ---------- */
  theme: {
    primary: "#2b2563",   // deep purple: headings, links, menu bar
    accent:  "#ffc72c",   // Pittsburgh gold: buttons and highlights
    soft:    "#f6f4ee"    // warm off-white behind the side panel and boxes
  },

  /* ---------- Which sections appear, and their menu labels ---------- */
  sections: {
    about: "About",
    topics: "Themes",
    examples: false,
    call: "Call for participation",
    speakers: "Speakers",
    dates: false,   // dates now show in a box beside the call for participation; put "Dates" back to also show the full section
    schedule: "Schedule",
    organizers: "Organizers",
    committee: "Program committee",
    papers: "Accepted papers",
    faq: false,
    related: false,
    contact: "Contact"
  },

  /* ---------- About ---------- */
  about: {
    heading: "About the workshop",
    paragraphs: [
      "As AI systems ingest increasingly vast datasets, the ethical and practical concerns surrounding centralized, large-scale data acquisition, particularly compensation, consent and provenance, grow more acute. In response, researchers and communities are developing participatory alternatives that center consent, provenance and community benefit.",
      "Yet making dataset production more participatory is not simply a matter of including more people. It raises complex questions about epistemic authority, extraction of labor and knowledge, ownership and governance, and how community interests can remain meaningful as data circulates across systems.",
      "Drawing on HCI’s tradition of participatory methods, this workshop explores community-led dataset production across the AI lifecycle, for training, fine-tuning and evaluation data alike. Through structured discussions and collaborative activities, participants will examine emerging practices, technical infrastructures, and strategies to mitigate tokenism, extraction and community burden."
    ],
    goalsHeading: "What we hope to build together",
    goals: [
      "A shared research agenda for applying participatory approaches to dataset construction",
      "A lasting network and online space for researchers and practitioners in this area",
      "A public-facing report of key takeaways, and a possible <em>Interactions</em> piece with interested attendees"
    ]
  },

  /* ---------- Themes / open challenges ---------- */
  topics: {
    heading: "Open challenges we will discuss",
    intro: "Group activities will focus on these questions, across the full dataset life cycle.",
    items: [
      { title: "Epistemic authority", text: "How can communities exercise meaningful authority over decisions about what knowledge is represented, how it is interpreted, and what counts as valid?" },
      { title: "Co-determination and ownership", text: "What forms of co-ownership or co-determination are possible over dataset creation, access, downstream use, and the models built from community contributions?" },
      { title: "Alignment and accountability", text: "How can communities and developers establish shared expectations around data use, and keep them meaningful as datasets circulate across contexts?" },
      { title: "Community-led governance", text: "What technical capacities, institutional arrangements and social infrastructures do communities need to exercise meaningful control over datasets over time?" },
      { title: "Opportunities for intervention", text: "When and where can participation meaningfully shape datasets and models, including whether and how to contribute feedback, domain knowledge or other situated expertise?" }
    ]
  },

  /* ---------- Example datasets (leave the list empty to hide) ----------
     url: makes the name a link. links: extra links shown under the text.
     image: preview picture (here, screenshots of each project's page) in
     assets/img/datasets/. credit: small caption under the text. */
  examples: {
    heading: "Datasets we will start from",
    intro: "To ground discussion, we will introduce datasets built by grassroots communities or with significant participation from contributors. Attendees are welcome to bring others.",
    items: [
      { title: "Mozilla Common Voice", text: "A series of speech datasets built by volunteers and language communities to support multilingual language technologies.", url: "https://commonvoice.mozilla.org/",
        links: [{ label: "Project website", url: "https://commonvoice.mozilla.org/" }],
        image: "assets/img/datasets/common-voice.jpg", credit: "Screenshot of commonvoice.mozilla.org" },
      { title: "World Wide Dishes", text: "Text and images of culinary dishes contributed by volunteers across the globe, with participatory mediators shaping the contribution process.", url: "https://huggingface.co/datasets/WorldWideDishes/worldwidedishes-v1",
        links: [{ label: "Dataset on Hugging Face", url: "https://huggingface.co/datasets/WorldWideDishes/worldwidedishes-v1" }, { label: "Dataset paper", url: "https://arxiv.org/abs/2406.09496" }, { label: "Data work paper", url: "https://arxiv.org/abs/2502.05961" }],
        image: "assets/img/datasets/world-wide-dishes.jpg", credit: "Screenshot of the dataset page on Hugging Face" },
      { title: "StammerTalk", text: "A stuttered speech dataset developed by a grassroots online community of Chinese-speaking people who stutter.", url: "https://arxiv.org/abs/2406.07256",
        links: [{ label: "CHI 2024 paper", url: "https://shaomei.github.io/pdfs/CHI24-stuttered-speech-dataset.pdf" }, { label: "AS-70 dataset paper", url: "https://arxiv.org/abs/2406.07256" }],
        image: "assets/img/datasets/stammertalk.jpg", credit: "First page of the AS-70 paper, co-authored with StammerTalk" }
    ]
  },

  /* ---------- Call for participation ---------- */
  call: {
    heading: "Call for participation",
    paragraphs: [
      "Grassroots communities and researchers have increasingly explored participatory approaches to developing datasets, as an alternative to extractive approaches such as scraping and low-wage annotation. These community-driven data projects show an alternative path toward data futures that center consent, provenance and community benefit.",
      "The HCI community is well positioned to support participatory dataset development, given its rich history of applying participatory methods to design. We welcome submissions examining the technical and social infrastructures that support participatory dataset development, at the intersection of participatory methods and dataset creation.",
      "Submissions should be <strong>2–4 pages</strong> and may describe research findings, interests or reflections. We welcome:"
    ],
    formats: [
      { name: "Empirical studies" },
      { name: "Theoretical frameworks" },
      { name: "Conceptual arguments" },
      { name: "Position papers" },
      { name: "Design fictions" }
    ],
    facts: [
      { k: "Length", v: "2–4 pages, excluding references" },
      { k: "Template", v: "Single-column format. We recommend the <a href=\"https://www.acm.org/publications/proceedings-template\">ACM template</a>." },
      { k: "Review", v: "Two reviewers per submission from the organizing team" },
      { k: "Publication", v: "Non-archival; posted on this website with authors’ permission" },
      { k: "Submission", v: "Online form (link below)" },
      { k: "Attendance", v: "At least one author attends in person; remote authors can present at the online meetup" }
    ],
    detailsHeading: "After acceptance",
    details: [
      "Accepted submissions are presented as a poster and a lightning talk at the workshop. Authors with accepted posters are prioritized for attendance.",
      "With authors’ permission, accepted submissions are posted on this website ahead of the conference (non-archival).",
      "Can’t travel to Pittsburgh? Authors can present at our online meetup two weeks before the workshop."
    ],
    templates: [
      { label: "ACM templates", url: "https://www.acm.org/publications/proceedings-template" }
    ],
    submitLabel: "Submit via the online form",
    submitUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdkeu_JOWM9iYvVKipSi0u60OR1OjG3Nj-zZu9bKC4WpC63Dw/viewform",
    note: "Questions? See the contact section below."
  },

  /* ---------- Important dates (deadlines are Anywhere on Earth) ---------- */
  dates: {
    heading: "Important dates",
    timezone: "Deadlines are Anywhere on Earth (AoE) and tentative until the CHI workshop schedule is confirmed.",
    items: [
      { label: "Submissions due",           date: "2027-02-15" },
      { label: "Notifications sent",        date: "2027-03-01" },
      { label: "Final versions due",        date: "2027-03-15" },
      { label: "Online meetup",             date: "Date TBA, about two weeks before the workshop" },
      { label: "Workshop at CHI 2027",      date: "Day TBA, May 2027" }
      // extended deadline example: { label: "Submissions due", date: "2027-01-22", was: "2027-01-15" }
    ]
  },

  /* ---------- Schedule ----------
     `time` can be a clock time ("09:00") or a length ("45 min").
     An item with only `session` starts a new block. */
  schedule: {
    heading: "Workshop schedule",
    note: "Exact times will be posted once CHI assigns the workshop’s day and slot.",
    items: [
      { session: "Session 1" },
      { time: "45 min", title: "Welcome and open poster session", detail: "Accepted posters are presented around the room. Attendees write the questions each poster raises on sticky notes, which the organizers cluster during the break." },
      { time: "45 min", title: "Group activity: open questions and challenges", detail: "Starting from exemplar datasets, groups discuss the roles people play in dataset creation, barriers to participation, and ethical challenges such as consent and misuse." },
      { session: "Break" },
      { session: "Session 2" },
      { time: "20 min", title: "Lightning talks", detail: "Poster authors present their work to the whole room." },
      { time: "50 min", title: "Group activity: community participation futures", detail: "Approaches to community-led ownership and governance, and where people can intervene in training, fine-tuning and evaluation data." },
      { time: "20 min", title: "Closing and next steps", detail: "Groups share takeaways and we plan how to keep the conversation going." }
    ]
  },

  /* ---------- Invited speakers (same fields as organizers; empty list hides it) ---------- */
  speakers: {
    heading: "Invited speakers",
    people: []
  },

  /* ---------- Organizers ----------
     photo: each organizer has a placeholder image in assets/img/organizers/.
     To use a real photo, upload a square .jpg with the SAME file name
     (e.g. riya-sinha.jpg) to replace it; no change here is needed.
     Or upload any file and point `photo` at it. Leave photo "" for initials.
     url: personal or lab page; it makes the name a link. */
  organizers: {
    heading: "Organizers",
    people: [
      { name: "Adriana Alvarado Garcia", affiliation: "Barcelona Supercomputing Center", url: "https://adrianaag.github.io/", photo: "assets/img/organizers/adriana-alvarado-garcia.jpg", bio: "Human-centered AI researcher working at the intersection of AI governance, human–AI interaction and data practices." },
      { name: "Hanlin Li", affiliation: "University of Texas at Austin", url: "https://www.hanlinli.com/", photo: "assets/img/organizers/hanlin-li.jpg", bio: "Assistant professor studying data work by online communities and community-driven data governance." },
      { name: "Silvia Cazacu", affiliation: "Télécom Paris, Institut Polytechnique de Paris", url: "https://viasilvia.github.io/", photo: "assets/img/organizers/silvia-cazacu.jpg", bio: "Postdoctoral researcher on power dynamics in infrastructural decisions about data, using data physicalization and serious games." },
      { name: "Samantha Dalal", affiliation: "Princeton University, CITP", url: "https://www.samantha-dalal.com/", photo: "assets/img/organizers/samantha-dalal.jpg", bio: "Postdoctoral researcher building systems that help communities investigate black-boxed algorithmic systems; co-founder of the Workers Algorithm Observatory." },
      { name: "Siobhan Mackenzie Hall", affiliation: "University of Oxford", url: "https://siobhanmackenziehall.com/", photo: "assets/img/organizers/siobhan-mackenzie-hall.jpg", bio: "Researcher in AI fairness and evaluation, building multimodal datasets with communities to capture cultural context." },
      { name: "Riya Sinha", affiliation: "University of Texas at Austin", url: "https://riyasinha.github.io/", photo: "assets/img/organizers/riya-sinha.jpg", bio: "PhD student studying how stakeholders align and diverge over the governance of community-produced data." },
      { name: "Michael Muller", affiliation: "Independent Researcher", url: "https://sites.google.com/view/michael-muller-independent-res/home", photo: "assets/img/organizers/michael-muller.jpg", bio: "Formerly Senior Research Scientist at IBM Research; co-founder of the CHI subcommittee on Critical and Sustainable Computing and Social Justice." }
    ]
  },

  /* ---------- Program committee (leave the list empty to hide) ----------
     Example: { name: "Jane Doe", affiliation: "University" } */
  committee: {
    heading: "Program committee",
    people: []
  },

  /* ---------- Accepted papers (empty list hides the section) ----------
     Example: { title: "Paper title", authors: "A. Author, B. Author", url: "papers/paper1.pdf" } */
  papers: {
    heading: "Accepted papers",
    items: []
  },

  /* ---------- FAQ (empty list hides it) ---------- */
  faq: {
    heading: "Frequently asked questions",
    items: [
      { q: "Can I attend without submitting a paper?", a: "[Yes / Space permitting. We expect 20–40 participants, and authors of accepted posters are prioritized.]" },
      { q: "Do I need to register for CHI?", a: "[Workshop attendees must register for the workshop and at least one day of CHI 2027. See the CHI 2027 registration page.]" },
      { q: "I can’t travel to Pittsburgh. Can I still take part?", a: "Yes. We will hold an online meetup about two weeks before the workshop, where authors who cannot travel can present their work." },
      { q: "Are submissions published?", a: "No. Submissions are non-archival, so you can publish the work elsewhere later. With your permission, we post accepted papers on this website." },
      { q: "I work outside academia. Can I submit?", a: "Yes. We welcome practitioners, community organizers and dataset builders as well as researchers." }
    ]
  },

  /* ---------- Related and previous workshops (cards; empty list hides it) ---------- */
  related: {
    heading: "Related workshops",
    intro: "This workshop builds on recent conversations at CHI and adjacent venues.",
    items: [
      { title: "Participatory Data Governance in Practice", text: "CHI 2026 workshop.", url: "" },
      { title: "Ethical Principles workshop", text: "FAccT 2026 workshop focused on the dataset creation stage.", url: "" }
    ]
  },

  /* ---------- Contact ---------- */
  contact: {
    heading: "Contact",
    text: "Questions about the workshop or submissions? Write to the organizers.",
    email: "participatorydatasets.chi2027@gmail.com",
    links: [
      // { label: "Mailing list", url: "https://..." },
      // { label: "Discord", url: "https://..." },
    ]
  },

  /* ---------- Footer ---------- */
  footer: "Towards Participatory Dataset Development · a workshop at ACM CHI 2027, Pittsburgh."
};
