import {
  FaHtml5,
  FaCss3,
  FaNodeJs,
  FaReact,
  FaSass,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaFacebook,
  FaGithub,
  FaNetworkWired,
} from "react-icons/fa";
import { DiJavascript } from "react-icons/di";
import {
  BiLogoMongodb,
  BiLogoFirebase,
  BiLogoRedux,
  BiLogoGit,
} from "react-icons/bi";
import { AiFillGithub } from "react-icons/ai";
import {
  SiPostman,
  SiExpress,
  SiTailwindcss,
  SiTensorflow,
  SiPytorch,
  SiLangchain,
  SiN8N,
  SiHuggingface,
  SiKeras,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiPlotly,
  SiJupyter,
  SiFastapi,
  SiStreamlit,
  SiTwilio,
  SiMake,
  SiCrewai,
  SiSupabase,
  SiOpenai,
  SiClaude,
  SiNextdotjs,
  SiTypescript,
  SiPostgresql,
  SiPython,
  SiShadcnui,
} from "react-icons/si";
import { BsDiagram3 } from "react-icons/bs";
import { TbPrompt, TbCode, TbBrain, TbPhoneCall } from "react-icons/tb";

import { VapiLogo, RetellLogo } from "../components/icons/brandLogos";

import portrait from "../assets/portfolio.jpeg";
import goHighLevelIcon from "../assets/gohighlevel.webp";

import webCampaignManager from "../assets/web-campaign-manager.jpg";
import campaignManagerCard from "../assets/campaign-manager-card-v2.jpg";
import webQuoteM8 from "../assets/web-quote-m8.jpg";
import quoteM8Card from "../assets/quotem8-card.jpg";
import webRestaurantAi from "../assets/web-restaurant-ai.jpg";
import ringRecepCard from "../assets/ringrecep-card.jpg";
import webEcommerce from "../assets/web-ecommerce-app.jpg";
import meetingWithTeacherCard from "../assets/meetingwithteacher-card.jpg";
import meetingWithTeacherCover from "../assets/meetingwithteacher-cover.jpg";

import aiDeepfake from "../assets/ai-deepfake-video-detection.jpg";
import skintegrityCard from "../assets/skintegrity-card.jpg";
import aiLungs from "../assets/ai-lungs-disease-detection.jpg";
import aiMitotic from "../assets/ai-mitotic-cell-classification.jpg";
import diabeticRetinopathyCard from "../assets/diabetic-retinopathy-card.jpg";
import hotspotInspectionCard from "../assets/hotspot-inspection-card.jpeg";
import hotspotInspectionCover from "../assets/hotspot-inspection-cover.jpg";
import aiArabic from "../assets/ai-arabic-sentiment-analysis.jpg";
import aiPersona from "../assets/ai-persona.jpg";
import aiPersonaCard from "../assets/ai-persona-card.jpg";
import phishDeskCard from "../assets/phishdesk-card.jpg";
import phishDeskCover from "../assets/phishdesk-cover.jpg";

import videoPipelineCard from "../assets/automation-ai-video-pipeline-card.jpg";
import videoPipelineCover from "../assets/automation-ai-video-pipeline-cover.jpg";
import videoPipelineDoc from "../assets/automation-ai-video-pipeline-doc.pdf";
import parkPizzaCard from "../assets/automation-park-pizza-card.jpg";
import parkPizzaCover from "../assets/automation-park-pizza-cover.jpg";
import parkPizzaDoc from "../assets/automation-park-pizza-doc.pdf";
import callAnalyticsCard from "../assets/automation-call-analytics-dashboard-card.jpg";
import callAnalyticsCover from "../assets/automation-call-analytics-dashboard-cover.jpg";
import callAnalyticsDoc from "../assets/automation-call-analytics-dashboard-doc.pdf";
import inGreenCard from "../assets/automation-in-green-polska-card.jpg";
import inGreenCover from "../assets/automation-in-green-polska-cover.jpg";
import inGreenDoc from "../assets/automation-in-green-polska-doc.pdf";
import knightFrankCard from "../assets/automation-knight-frank-card.jpg";
import knightFrankCover from "../assets/automation-knight-frank-cover.jpg";
import knightFrankDoc from "../assets/automation-knight-frank-doc.pdf";
import robotoCard from "../assets/automation-roboto-tokyo-grill-card.jpg";
import robotoCover from "../assets/automation-roboto-tokyo-grill-cover.jpg";
import robotoDoc from "../assets/automation-roboto-tokyo-grill-doc.pdf";
import abuTaxiCard from "../assets/automation-abu-taxi-card.jpg";
import abuTaxiCover from "../assets/automation-abu-taxi-cover.jpg";
import abuTaxiDoc from "../assets/automation-abu-taxi-doc.pdf";
import localBoosterCard from "../assets/automation-local-booster-card.jpg";
import localBoosterCover from "../assets/automation-local-booster-cover.jpg";
import localBoosterDoc from "../assets/automation-local-booster-doc.pdf";
import himollaCard from "../assets/automation-himolla-card.jpg";
import himollaCover from "../assets/automation-himolla-cover.jpg";
import himollaDoc from "../assets/automation-himolla-doc.pdf";
import gastamoCard from "../assets/automation-gastamo-card.jpg";
import gastamoCover from "../assets/automation-gastamo-cover.jpg";
import gastamoDoc from "../assets/automation-gastamo-doc.pdf";

export const profile = {
  name: "Muhammad Hamza Azhar",
  shortName: "Hamza Azhar",
  initials: "HA",
  roles: [
    "Full-Stack Developer",
    "AI Engineer",
    "Automation Engineer",
    "Voice AI Agent Builder",
  ],
  bio: "I build full-stack web apps, train deep learning models for computer vision and NLP, and ship AI voice agents and automations that run real businesses, turning complex ideas into scalable, production-ready software.",
  tagline: "Building intelligent web apps, AI models and voice agents that do real work.",
  location: "Islamabad, Pakistan",
  email: "ha741252@gmail.com",
  phone: "+92 330 5857415",
  phoneHref: "tel:+923305857415",
  whatsapp: "https://api.whatsapp.com/send?phone=923305857415",
  photo: portrait,
  resume: null,
};

export const contactFormEndpoint =
  "https://getform.io/f/b9512338-e05e-4792-a384-52cfd371a0fc";

export const socials = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    link: "https://github.com/muhammadhamzaazhar",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/muhammad-hamza-azhar-996289314/",
  },
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    link: "https://api.whatsapp.com/send?phone=923305857415",
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    link: "https://www.instagram.com/mhamza._.azhar/",
  },
  {
    name: "Facebook",
    icon: <FaFacebook />,
    link: "https://www.facebook.com/hamza.azhar.3517/",
  },
];

export const services = [
  {
    category: "web",
    icon: <TbCode />,
    title: "Full-Stack Web Development",
    description:
      "Production web apps from database to UI: SaaS dashboards, AI-powered products and storefronts that are fast, responsive and built to scale.",
    tools: ["React", "Next.js", "Node.js", "PostgreSQL", "Supabase"],
  },
  {
    category: "ai",
    icon: <TbBrain />,
    title: "AI & Deep Learning",
    description:
      "Computer vision, medical imaging and NLP models, from paper reproductions and LoRA fine-tuning to explainable, deployed inference.",
    tools: ["PyTorch", "TensorFlow", "Hugging Face", "FastAPI", "LangChain"],
  },
  {
    category: "automation",
    icon: <TbPhoneCall />,
    title: "AI Automation & Voice Agents",
    description:
      "Voice receptionists, outbound calling agents and n8n workflows that answer calls, qualify leads, take orders and book appointments around the clock.",
    tools: ["Vapi", "Retell AI", "n8n", "Twilio", "GoHighLevel"],
  },
];

export const experience = [
  {
    company: "Evernect",
    role: "Full-Stack AI Automation Engineer",
    period: "Sep 2025 – Present",
    type: "Full-time",
    description:
      "Building AI voice agents and automations for clients across the US, Europe and Australia, from inbound receptionists and outbound calling agents to n8n workflows, CRM integrations and real-time call analytics, alongside full-stack SaaS products such as QuoteM8, Campaign Manager and RingRecep.",
    tags: ["Vapi", "Retell AI", "n8n", "React", "Supabase"],
  },
  {
    company: "EGeeks Global",
    role: "AI Engineer Intern",
    period: "Jun 2025 – Sep 2025",
    type: "Internship",
  },
  {
    company: "National Center for Physics",
    role: "Generative AI Engineer Intern",
    period: "Mar 2025 – May 2025",
    type: "Internship",
  },
];

export const education = [];

export const categories = [
  { key: "all", label: "All" },
  { key: "web", label: "Web Development" },
  { key: "ai", label: "AI / ML" },
  { key: "automation", label: "Automation" },
];

export const categoryLabels = {
  web: "Web Development",
  ai: "AI / ML",
  automation: "AI Automation",
};

export const projects = [
  {
    id: "ai-video-pipeline",
    category: "automation",
    featured: true,
    title: "AI Video Automation Pipeline",
    summary:
      "A news-to-video pipeline for a US political candidate: it scores the day's stories, drafts on-voice scripts, renders an AI presenter and publishes automatically once a human approves.",
    tags: ["n8n", "OpenAI", "HeyGen", "Meta Graph API"],
    image: videoPipelineCard,
    cover: videoPipelineCover,
    doc: videoPipelineDoc,
    description:
      "A candidate standing in a US general election needed to publish short-form video constantly, reacting to news while it was still news – a pace no small communications team can match when every video has to be researched, scripted, filmed, edited, captioned, scheduled, and posted. We built an AI video pipeline that does all of it except the three decisions that should stay with a human: which story to cover, which script to use, and whether the finished video goes out. Every morning it reads the news on the candidate's campaign issues, his district, and the people named in the race, pulling the article text behind each shortlisted story rather than relying on headlines. Duplicate coverage is grouped, each story is scored on outlet count, locality, freshness, and relevance to the race, and anything already covered in the past week is pushed down. A dedicated selection step then surfaces up to three stories worth speaking about – each with an angle drafted in the candidate's own voice and checked against his published positions. The team picks one, and a single click produces three script variants, platform-specific captions, and hashtags. An AI presenter delivers the chosen script with captions burned in by a custom rendering service; the presenter look rotates, and the highlighted words and highlight colour are chosen per video, so the feed never looks templated. Once a person approves the finished video, it publishes itself to Facebook and Instagram at the scheduled time, offset by a few random minutes. Guardrails are built in: scripts may use only the supplied topic and angle, any angle that conflicts with or isn't covered by his published positions is flagged for the reviewer, every post carries an AI disclosure, and each news-based video traces back to its source articles. Every week the system compares its strongest and weakest videos and writes what the winners have in common into the guidance for the next round of scripts, so the writing keeps adapting to what the audience actually watches.",
    testimonial: {
      name: "Glenn Arcaro",
      role: "Social Media Manager, US Political Candidate",
      quote:
        "We needed to be part of the conversation every day, and a small team simply can't research, script, film, and edit at that pace. Now we start each morning with a shortlist of stories already scored and an angle drafted the way our candidate actually talks. We pick the story, pick the script, approve the finished video, and it goes out to Facebook and Instagram on schedule. What gave us confidence was the guardrails - anything that doesn't line up with a position we've already taken gets flagged before it reaches us, and every post traces back to its source. We keep control of every decision that matters, and the scripts keep getting sharper as the system learns what our audience responds to.",
    },
  },
  {
    id: "quote-m8",
    category: "web",
    featured: true,
    title: "QuoteM8",
    summary:
      "An AI receptionist and quoting platform for trades businesses: it answers new enquiries, takes job details and sends quotes or invoices in minutes, not hours.",
    tags: ["SaaS", "AI Receptionist", "Voice AI", "Dashboard"],
    image: quoteM8Card,
    cover: webQuoteM8,
    live: "https://quotem8.ai/",
    description:
      "QuoteM8 gives tradespeople an AI receptionist that answers new enquiries, captures job details and sends quotes or invoices while they're out on the job. Behind it sits a full business dashboard covering quotes, invoices, the AI call agent and the services catalogue, with weekly stats on quotes created and invoices collected.",
  },
  {
    id: "deepfake-detection",
    category: "ai",
    featured: true,
    title: "Deepfake Video Detection",
    summary:
      "Final-year thesis: a deep neural network that flags deepfakes by combining optical artifacts with Transdermal Optical Imaging (blood-flow) features, served through a web app.",
    tags: ["PyTorch", "Vision Transformers", "Next.js", "Supabase"],
    image: skintegrityCard,
    cover: aiDeepfake,
    live: "https://skintegrity-deepfake-detection.vercel.app/",
    github: "https://github.com/muhammadhamzaazhar/DeepFake-Video-Detection",
    description: [
      "My final-year thesis: \"Development of a DNN-based Deepfake Video Detection System using multi-modality features\". The system combines optical artifacts (facial landmark distortions, unnatural motion) with Transdermal Optical Imaging features, the subtle blood-flow patterns beneath the skin that generators fail to reproduce.",
      "It reproduces and builds on the Convolutional Vision Transformer (CViT) and TALL-TimeSformer, which uses a compact thumbnail layout for efficient video representation. Models are hosted on Modal with Supabase for storage, and a Next.js front end on Vercel gives real-time authenticity checks in the browser.",
    ],
  },
  {
    id: "park-pizza",
    category: "automation",
    title: "Personalized Reservation & Ordering",
    summary:
      "A Retell voice agent for Park Pizza that greets returning callers by name, takes orders and reservations, and logs everything to Google Sheets through n8n.",
    tags: ["Retell AI", "n8n", "Google Sheets", "Voice AI"],
    image: parkPizzaCard,
    cover: parkPizzaCover,
    doc: parkPizzaDoc,
    description:
      "Park Pizza & Brewing Company, a local spot known for wood-fired pizzas and craft beer, was taking a growing volume of phone orders – and feeling the strain: order details collected differently by every staff member, no memory of returning customers, and no record of completed orders. We built Park, a conversational AI voice agent on Retell, orchestrated through n8n, that handles inbound orders the way an experienced team member would. The moment a call comes in, an n8n webhook looks the number up in a Google Sheets customer database – before Park even says hello – so returning callers are greeted by name and offered their last order in seconds. New customers are guided through a natural, one-question-at-a-time flow for pickup, delivery, or dine-in, with sizes, sauces, and toppings collected systematically so nothing is missed. Park books reservations by checking live availability, sends menu and confirmation links by SMS or email, and logs every completed order back to the sheet – building the history that powers the next call's recognition. The result: consistent, accurate orders on every call, regulars recognized instantly, and staff freed from the phone to focus on hospitality.",
    testimonial: {
      name: "Danny Marsh",
      role: "Owner, Park Pizza & Brewing Company",
      quote:
        "The part that still gets our regulars every time is that it knows them. Someone calls in and it greets them by name and offers their usual before they've even said what they want - that used to depend entirely on which staff member picked up. Now every order comes through the same way, sizes and toppings and all, nothing missed. It even handles our reservations and logs everything on its own. My team's back on the floor taking care of the people actually in the building instead of being stuck on the phone during a rush.",
    },
  },
  {
    id: "campaign-manager",
    category: "web",
    title: "Campaign Manager",
    summary:
      "Upload a CSV, connect a VAPI account and launch AI voice-calling campaigns with scheduling, retry logic and live per-call status tracking.",
    tags: ["SaaS", "Vapi", "Voice AI", "Scheduling"],
    image: campaignManagerCard,
    cover: webCampaignManager,
    live: "https://campaign-manager-frontend-3fqp.onrender.com/",
    description:
      "Campaign Manager turns a contact list into an outbound AI calling campaign. Users upload a CSV of contacts, connect their VAPI account and launch automated voice calls, run now or scheduled for later, with retry logic for unanswered numbers and a live view of every call's status (answered, in progress, queued, no answer) plus campaign totals for calls placed, answered and booked.",
  },
  {
    id: "chest-xray",
    category: "ai",
    title: "Lungs Disease Detection",
    summary:
      "Multi-label classification of 14 thoracic diseases on NIH ChestX-ray14, ending in a faithful PyTorch reproduction of DannyNet with focal loss and Grad-CAM.",
    tags: ["PyTorch", "DenseNet", "Grad-CAM", "Medical Imaging"],
    image: aiLungs,
    github:
      "https://github.com/muhammadhamzaazhar/Automated-Lungs-Disease-Detection-ChestXray14",
    metrics: [
      { value: "0.831", label: "Mean test AUC" },
      { value: "14", label: "Disease classes" },
      { value: "112k", label: "Chest X-rays" },
    ],
    description: [
      "An iterative research project on the NIH ChestX-ray14 dataset (~112,000 frontal X-rays, 14 thoracic disease classes). It starts with exploratory analysis and classical ML on a 2-class subset, scales to a DenseNet-121 + ResNet-50 multi-backbone CNN, and ends with a faithful PyTorch reproduction of the DannyNet paper.",
      "The final model uses end-to-end fine-tuning, focal loss, AdamW, per-class threshold tuning, Weights & Biases tracking and Grad-CAM interpretability. It reaches a mean test AUC of 0.831 and beats the original CheXNet on 4 of the 14 diseases.",
    ],
  },
  {
    id: "call-analytics",
    category: "automation",
    title: "AI Call Analytics Dashboard",
    summary:
      "One real-time dashboard for an agency's voice agents: Retell webhooks stream call data into Supabase and a React app shows volume, sentiment, cost, recordings and transcripts.",
    tags: ["Retell AI", "Supabase", "React", "Webhooks"],
    image: callAnalyticsCard,
    cover: callAnalyticsCover,
    doc: callAnalyticsDoc,
    description:
      "Naura Agency was running multiple AI voice agents across different businesses and had no single place to see how any of them were performing – call volumes, durations, recordings, and transcripts were scattered, and analyzing agent effectiveness meant manual effort with no real-time view. We designed and built a complete AI Call Analytics Platform that brings everything into one dashboard. When a call ends, the Retell AI voice agent automatically pushes the call data through a webhook into a Supabase database, and a custom React dashboard processes and visualizes it instantly. From a single interface, businesses can track total calls, call duration, customer sentiment, and cost, play back recordings, and search transcripts – all updating in real time as new calls come in. The architecture is built to scale: new voice agents can be added without redesigning the platform. The result is full visibility into agent performance, faster decisions from instantly available metrics, and the elimination of manual reporting.",
    testimonial: {
      name: "Marcus Reeves",
      role: "Founder, Naura Agency",
      quote:
        "We were running voice agents for a handful of different businesses and had no real way to see what was happening across them - call volumes, costs, how customers were actually feeling on the calls. This dashboard pulled all of it into one place, updating on its own as calls come in. I can now open one screen and see exactly how every agent is performing, pull a recording or transcript in seconds, and spot a problem before a client even calls to ask. It turned a pile of scattered data into something we actually run the business on.",
    },
  },
  {
    id: "restaurant-ai",
    category: "web",
    title: "Restaurant AI",
    summary:
      "RingRecep: a 24/7 AI phone receptionist for restaurants that answers in the owner's voice, takes reservations, reads the menu and forwards messages.",
    tags: ["SaaS", "Voice AI", "Reservations", "Onboarding"],
    image: ringRecepCard,
    cover: webRestaurantAi,
    live: "https://restaurant-ai-frontend-2cy7.onrender.com/",
    description:
      "RingRecep lets a restaurant spin up its own AI phone receptionist in minutes. The receptionist answers every call in the owner's voice, takes reservations, reads out the menu and forwards messages, so no booking is lost when the team is busy. The product covers marketing site, self-serve onboarding and the live call experience.",
  },
  {
    id: "mitotic-classification",
    category: "ai",
    title: "Mitotic Cell Classification",
    summary:
      "An explainable classifier for atypical vs normal mitotic figures in breast histopathology: Virchow2 foundation model, LoRA fine-tuning, Grad-CAM++ and attention rollout.",
    tags: ["PyTorch", "LoRA", "Foundation Models", "Explainable AI"],
    image: aiMitotic,
    github:
      "https://github.com/muhammadhamzaazhar/Explainable-System-For-Mitosis-Cell-Classification",
    metrics: [
      { value: "0.945", label: "ROC-AUC" },
      { value: "0.861", label: "Balanced accuracy" },
      { value: "5.3M", label: "Trainable params" },
    ],
    description: [
      "Atypical mitotic figures are an independent prognostic marker in breast cancer, but identifying them by hand is slow and subjective (~78% agreement between pathologists). This system classifies atypical vs normal mitotic figures in H&E-stained images.",
      "It fine-tunes Virchow2, a ViT-H/14 pathology foundation model, with LoRA: 99.2% of the model stays frozen and only 5.3M parameters train, so it fits on a single Kaggle T4. A 4-fold ensemble with 8-view test-time augmentation, threshold tuning and temperature-scaled calibration reaches 0.861 balanced accuracy and 0.945 ROC-AUC, with Grad-CAM++ and attention rollout showing what the model looks at.",
    ],
  },
  {
    id: "roboto-tokyo-grill",
    category: "automation",
    title: "AI Restaurant Ordering & Payment",
    summary:
      "Phone ordering for a multi-location grill: live Square menus and modifiers, orders created directly in Square, and payment links sent by SMS before the call ends.",
    tags: ["Voice AI", "Square API", "Payments", "SMS"],
    image: robotoCard,
    cover: robotoCover,
    doc: robotoDoc,
    description:
      "Roboto Tokyo Grill runs multiple locations and takes a high volume of phone orders every day – which meant staff tied up on calls, mistakes from manual entry, fiddly modifier choices, and delays getting payment links out. We built a complete AI-powered ordering system that handles the whole call end to end. The voice assistant pulls a live, location-specific menu straight from Square, guides the customer through items and modifiers, and validates availability as it goes. Once the order is confirmed, the system creates it directly in Square, calculates totals and tax, generates a secure payment link, and sends it to the customer by SMS or email – along with delivery links for DoorDash or Uber Eats when needed. Orders are mapped to real Square catalog IDs, so accuracy is built in, and the whole flow runs without staff intervention. The result is faster service, fewer errors, automated payments, and a modern ordering experience that scales to far more orders without adding headcount.",
    testimonial: {
      name: "Kevin Tran",
      role: "Owner, Roboto Tokyo Grill",
      quote:
        "Phone orders were eating up our team during every rush - someone always stuck on the line instead of helping in-house, and the mistakes added up fast. Now the AI takes the order, pulls the right menu for whichever location the customer wants, gets the modifiers right, and texts them a payment link before they even hang up. Orders come through clean and already paid for. Across our Tallahassee locations it's let us handle way more volume without putting another person on the phones.",
    },
  },
  {
    id: "meeting-with-teacher",
    category: "web",
    title: "Meeting With Teacher",
    summary:
      "VivaBot: an AI meeting assistant for vivas, thesis defences, supervisor meetings and job interviews that listens live and suggests answers drawn from your own thesis, notes or CV.",
    tags: ["React", "OpenAI", "Deepgram", "WebRTC"],
    image: meetingWithTeacherCard,
    cover: meetingWithTeacherCover,
    live: "https://meetingwithteacher.com/",
    description: [
      "Meeting With Teacher (VivaBot) is an AI assistant for the conversations students and job seekers prepare hardest for: viva and thesis defences, supervisor meetings, admission interviews and job interviews. Users upload their thesis, notes or CV once and share their Zoom, Teams or Google Meet audio; the assistant detects each question as it's asked and shows a suggested answer grounded in their own documents. A mock interview mode asks realistic academic and job questions with instant feedback, and every session ends with a transcript, the questions asked and downloadable notes.",
      "I worked on phase 1 as an AI Engineer Intern at EGeeks Global, within a cross-functional team. I built React UI components for real-time interaction and feedback, integrated the OpenAI API to generate mock interviews and Deepgram for real-time transcription during live sessions, and researched lip-sync and video generation models (MuseTalk, Wav2Lip, Wan2.1, Hallo3) alongside real-time avatar streaming over WebRTC with HeyGen, Anam, Tavus and D-ID.",
    ],
  },
  {
    id: "arabic-sentiment",
    category: "ai",
    title: "Arabic Sentiment Analysis",
    summary:
      "Classifies Arabic app reviews as positive, negative or neutral: a training pipeline picks the best of four models by F1, served by FastAPI behind a Next.js UI.",
    tags: ["NLP", "Scikit-learn", "FastAPI", "Next.js"],
    image: aiArabic,
    live: "https://arabic-sentiment-analysis-app.vercel.app/",
    github: "https://github.com/muhammadhamzaazhar/Arabic-Sentiment-Analysis",
    description:
      "An end-to-end Arabic NLP project. The ML pipeline loads raw review data, removes duplicates and empty rows, balances the labels, cleans the Arabic text, then trains Multinomial Naive Bayes, Logistic Regression, SVC and Random Forest models and keeps the best by F1 score along with its metrics and charts. A FastAPI service serves the model, and a Next.js front end lets you try it live and explore how the winning model was chosen.",
  },
  {
    id: "knight-frank",
    category: "automation",
    title: "Real-Estate Lead Lifecycle System",
    summary:
      "Three sequenced voice agents for Knight Frank Australia that keep the owner database warm, promote every new listing and follow up interest until it's hot, warm or cold.",
    tags: ["Multi-Agent", "Voice AI", "Real Estate", "Lead Nurturing"],
    image: knightFrankCard,
    cover: knightFrankCover,
    doc: knightFrankDoc,
    description:
      "Knight Frank's commercial property desk was running three separate outbound jobs by hand: refreshing the owner database to surface live requirements, alerting every contact the moment a new listing went live, and chasing interested leads until they converted or went cold. Each is repetitive, time-sensitive, and exactly the kind of process that degrades when it depends on individual rep memory. We built a sequenced three-agent voice AI pipeline, with each agent owning one stage of the lifecycle. Jacqui runs continuously, qualifying the database on a disciplined eight-week cycle and surfacing any buy, sell, or lease requirement. Gabbi fires on every new listing, promoting it to the full eligible database, capturing interest, and sending the information memorandum – and if a contact isn't interested in that property, she pivots straight into Jacqui's requirement check. Becky then takes Gabbi's interested contacts through a fixed three-week follow-up, classifying every outcome as hot, warm, or cold. Each agent hands off to a human only at the moment real intent appears, and all three respect a shared opt-out list. The result is a database kept permanently warm, every listing promoted instantly, structured hot/warm/cold reporting per listing, and human time spent only on deals actually forming.",
    testimonial: {
      name: "James Whitfield",
      role: "Head of Commercial Sales, Knight Frank Australia",
      quote:
        "Keeping our database warm and chasing every bit of interest on a new listing was always the first thing to slip when the desk got busy. Now it just runs. The database gets worked through on a steady cycle, every new listing goes out to the whole list the moment it's live, and the follow-up actually happens on schedule instead of depending on who remembered. What I value most is that my agents only get pulled in when there's genuine intent - by then it's already sorted into hot, warm, or cold, so they're spending their time on real conversations, not cold dials.",
    },
  },
  {
    id: "ai-persona",
    category: "ai",
    title: "AI Persona",
    summary:
      "Real-time emotive digital persona built on Anam AI: talk or type, and a lifelike avatar replies in natural speech with synchronized facial expressions.",
    tags: ["Anam AI", "Real-time Video", "Speech", "Node.js"],
    image: aiPersonaCard,
    cover: aiPersona,
    live: "https://anam-ai-persona.vercel.app/",
    github: "https://github.com/muhammadhamzaazhar/Anam-AI-Persona",
    description:
      "A demo app that integrates Anam AI's real-time digital personas for human-like conversations. Whatever you type, or say through the microphone, is transcribed and spoken back by a lifelike avatar with synchronized facial expressions, alongside a running chat history. The persona can be switched from echo mode to fully autonomous conversation by plugging in a custom LLM, avatar and voice.",
  },
  {
    id: "himolla",
    category: "automation",
    title: "Front Desk Agent for Furniture Brands",
    summary:
      "A four-agent VAPI squad that detects the caller's language, routes ten call types in German, English or French and transfers calls silently through 3CX.",
    tags: ["Vapi", "Multi-Agent", "Multilingual", "3CX"],
    image: himollaCard,
    cover: himollaCover,
    doc: himollaDoc,
    description:
      "Himolla Polstermöbel, one of Europe's largest upholstered-furniture manufacturers, receives inbound calls in German, English, and French – from retailers and end customers to outlet and emergency enquiries – and every call previously needed a bilingual operator to route it. We built Molly, a multilingual AI phone assistant on VAPI using a four-agent squad architecture: an initial agent detects the caller's language from their country code, then hands off to a dedicated German, English, or French agent running identical routing logic natively. Molly handles ten distinct call categories through a structured decision tree – sales, service technicians, the outlet, complaints, departments, and 24/7 emergencies – transferring calls silently through the company's 3CX phone system. It looks up service technicians by postal code and sends details by SMS, checks office and outlet status dynamically, knows Bavarian public holidays through 2028, and delivers a compliant recording notice on every call. The result: 100% of inbound calls handled automatically in the caller's own language, around the clock.",
    testimonial: {
      name: "Andreas Bruckner",
      role: "Head of Customer Service, Himolla Polstermöbel GmbH",
      quote:
        "We were tying up a bilingual operator on every single call just to figure out the language and where to route it. Molly handles all of that herself now - German, English, and French - and gets each call to the right place the first time. The service-technician lookup by postal code and the automatic SMS have been a real relief for our team. It runs even on Bavarian holidays without us thinking about it.",
    },
  },
  {
    id: "ecommerce-app",
    category: "web",
    title: "E-commerce App",
    summary:
      "A clothing storefront built with React and Redux: browsable categories and collections, a persistent cart and user authentication.",
    tags: ["React", "Redux", "Firebase", "E-commerce"],
    image: webEcommerce,
    live: "https://react-crwn-clothing-app.netlify.app/",
    github: "https://github.com/muhammadhamzaazhar/e-commerce-app",
    description:
      "A clothing e-commerce storefront built with React and Redux. Shoppers can browse categories and collections, add products to a cart that keeps its state across pages, and sign in to their account.",
  },
  {
    id: "phishdesk",
    category: "ai",
    title: "PhishDesk",
    summary:
      "A phishing investigation platform for security teams: an XGBoost and DistilBERT ensemble scores each email and explains why, and flagged emails open cases backed by a tamper-evident audit log.",
    tags: ["DistilBERT", "XGBoost", "Explainable AI", "FastAPI"],
    image: phishDeskCard,
    cover: phishDeskCover,
    description: [
      "PhishDesk helps a security team catch phishing emails and keep a verifiable record of how each one was handled. Emails arrive by paste, as an uploaded .eml file, or straight from an organisation inbox watched over read-only IMAP. Each one is cleaned (HTML reduced to visible text, every link collected and links whose text hides a different domain flagged), stored with a SHA-256 fingerprint, then scored by two models: XGBoost over TF-IDF words plus hand-built warning signs such as urgency language, IP-address links and lookalike domains, and DistilBERT, which reads the email for meaning. Their average gives a Legitimate, Suspicious or Phishing verdict.",
      "Every verdict is explained. XGBoost's per-feature contributions instantly highlight the words that pushed the score up or down and list the warning signs, while a deeper LIME explanation of the DistilBERT score runs as a background job on a separate Modal worker with live progress in the UI.",
      "Suspicious and phishing emails open a case that follows a fixed review path (Open, Under review, Confirmed phishing or False alarm, Closed) with assignment, append-only notes, a timeline and a PDF report with defanged links; confirming phishing first re-checks the stored email against its original fingerprint. Every action lands in an append-only, hash-chained audit log that admins can verify end to end, and Viewer, Analyst and Admin roles are enforced on every API request. Built with Next.js and TypeScript on Vercel, FastAPI on Modal and Supabase PostgreSQL.",
    ],
  },
  {
    id: "local-booster",
    category: "automation",
    title: "Agent for Marketing & Lead Management",
    summary:
      "A 24/7 VAPI assistant wired into GoHighLevel through n8n: it answers product questions, qualifies leads and books demos across three calendars live on the call.",
    tags: ["Vapi", "n8n", "GoHighLevel", "Knowledge Base"],
    image: localBoosterCard,
    cover: localBoosterCover,
    doc: localBoosterDoc,
    description:
      "Local Booster, an AI-powered advertising platform in Poland, was handling every inbound call manually – losing after-hours leads and tying up sales reps with repetitive questions. We built a 24/7 voice AI assistant named Alex, powered by a VAPI voice agent and an n8n automation backend wired into GoHighLevel. Alex answers support questions across all three of their products from dedicated knowledge bases, qualifies new leads with product-specific questions, and books demos live during the call with real-time availability across three separate calendars. Every caller is profiled in the CRM from the first second of the call, so no lead is ever lost – even if the call drops. Slot filtering and lead routing run in-memory to keep the conversation fast and natural, and every API path has full error handling so callers never hit silence. The result: round-the-clock call coverage, consistent lead capture, and demos booked without a human picking up the phone.",
    testimonial: {
      name: "Kamil Nowak",
      role: "Head of Sales, Local Booster",
      quote:
        "Before this, every call that came in after hours was a lead we simply lost. Now our assistant answers around the clock, knows which of our three products the caller is asking about, and books the demo right there on the call. Our reps walk in each morning to a calendar that's already filling itself. It's been one of the best operational decisions we've made.",
    },
  },
  {
    id: "diabetic-retinopathy",
    category: "ai",
    title: "Diabetic Retinopathy Detection",
    summary:
      "Five-grade diabetic retinopathy classification from retinal fundus photos, comparing ImageNet CNNs, DINOv2 and the retina-pretrained RETFound on a rebuilt, leak-free multi-source dataset.",
    tags: ["PyTorch", "RETFound", "Medical Imaging", "Grad-CAM"],
    image: diabeticRetinopathyCard,
    cover: diabeticRetinopathyCard,
    github:
      "https://github.com/muhammadhamzaazhar/Diabetic-Retinopathy-Detection-Using-Retina-Fundus-Images",
    metrics: [
      { value: "0.965", label: "Referable-DR AUC" },
      { value: "0.879", label: "Test QWK" },
      { value: "24.7k", label: "Fundus images" },
    ],
    description: [
      "A research project on grading diabetic retinopathy from a single fundus photo into five severity levels (No DR, Mild, Moderate, Severe, Proliferative), where grade 2 and above needs referral to an eye specialist. It tests whether retina-specific pretraining beats natural-image pretraining, comparing EfficientNet-B3, ConvNeXt-Small, DINOv2 ViT-B/L and RETFound, first on APTOS 2019 and then on a 24,740-image multi-source set combining APTOS, DDR, EyePACS, IDRiD and Messidor. The published multi-source split leaked augmented copies of the same retina across splits, so it was rebuilt with one image per eye and every eye and patient kept to a single split.",
      "Training crops each image to the retina and uses heavy augmentation, class-balanced sampling, an ordinal SORD loss, gradual unfreezing and layer-wise learning-rate decay, EMA weights and test-time augmentation, with 5-fold grouped cross-validation and thresholds tuned only on out-of-fold data. On the leak-free 3,524-image test set RETFound is the best single model (QWK 0.880), and a weighted ensemble with the two CNNs reaches 0.752 macro-F1 and 0.965 referable-DR AUC, checked with bootstrap confidence intervals, McNemar's test and Grad-CAM.",
    ],
  },
  {
    id: "in-green-polska",
    category: "automation",
    title: "B2B Cold-Calling Data Agent",
    summary:
      "An outbound voice agent that gets past reception to the pallet-purchasing decision-maker and captures clean contact details on every call.",
    tags: ["Voice AI", "Outbound", "Lead Generation", "B2B"],
    image: inGreenCard,
    cover: inGreenCover,
    doc: inGreenDoc,
    description:
      "In Green Polska manufactures and services wooden pallets – sales, repair, and buy-back – for businesses that move goods at scale. Their bottleneck wasn't closing deals; it was getting past reception to the one person who actually decides on pallet purchasing, and capturing usable contact details for them. We built a single-purpose outbound voice AI agent, presented to callers as a named company representative, with one non-negotiable goal: obtain the decision-maker's name, phone, email, and preferred callback time on every call. Every branch of the script serves that outcome rather than trying to sell. The agent navigates gatekeepers to identify the right contact, handles the common objections – \"we already have a supplier,\" \"not interested,\" \"no time\" – with a consistent, correct response each time, and reframes dead-ends around In Green's real differentiators like pallet buy-back and collection. It never quotes prices or makes commitments; the moment a real opportunity appears, it's handed to a human Manager for the sales conversation. The result is clean, standardized lead data captured at high call volume, gatekeeper calls converted into a path to the buyer, and no contact lost cold on a single attempt – every \"no\" degrades into a buy-back angle or a scheduled callback.",
    testimonial: {
      name: "Marek Wiśniewski",
      role: "Dyrektor Sprzedaży, In-Green Polska",
      quote:
        "The hard part for us was never the sale - it was reaching the right person and walking away with details we could actually use. Now the calls get worked through at a volume we could never manage by hand, the common objections get the same solid answer every time, and what lands on my desk is a clean contact: name, phone, email, and when to call back. My team only picks up the phone when there's a genuine opportunity already waiting for them, so they spend their time preparing offers instead of chasing receptionists.",
    },
  },
  {
    id: "thermal-hotspot-inspection",
    category: "ai",
    title: "Thermal Hotspot Inspection",
    summary:
      "Finds overheating electrical equipment in FLIR thermal images and matches each hotspot to the substation equipment a custom YOLOv8 model detects in the photo.",
    tags: ["YOLOv8", "Thermal Imaging", "Object Detection", "FastAPI", "Next.js"],
    image: hotspotInspectionCard,
    cover: hotspotInspectionCover,
    github:
      "https://github.com/muhammadhamzaazhar/Thermal-Hotspot-Inspection-And-Object-Detection",
    metrics: [
      { value: "0.72", label: "Test mAP50" },
      { value: "0.47", label: "Test mAP50-95" },
      { value: "15", label: "Equipment classes" },
    ],
    description: [
      "An inspection tool for substations built around the FLIR C5 thermal camera. It reads per-pixel temperatures from the radiometric JPG, flags abnormally hot regions, aligns the thermal image with the camera's optical photo, detects equipment such as breakers, disconnect switches, insulators, lightning arresters and transformers, and reports which piece of equipment each hotspot sits on. Hotspots are found either with a fixed temperature threshold or, by default, adaptively as pixels several standard deviations above the scene median, with defaults based on NETA infrared inspection criteria.",
      "Equipment detection uses a YOLOv8m model trained at 1280 px on a 15-class substation equipment dataset, reaching 0.72 mAP50 and 0.47 mAP50-95 on the held-out test set, with Grounding DINO and YOLO-World available as alternatives. Images arrive through a watched FLIR Ignite Sync folder or are uploaded to a Next.js app, which calls a FastAPI backend that streams each stage of the inspection back as it completes.",
    ],
  },
  {
    id: "abu-taxi",
    category: "automation",
    title: "Multilingual Driver Notifications",
    summary:
      "A VAPI agent orchestrated in n8n that calls drivers in Polish, Ukrainian or English, verifies identity, delivers document notices and logs every outcome.",
    tags: ["Vapi", "n8n", "Multilingual", "Google Sheets"],
    image: abuTaxiCard,
    cover: abuTaxiCover,
    doc: abuTaxiDoc,
    description:
      "Abu Taxi, a taxi company in Poland with a multilingual driver workforce, needed a way to stop manually phoning drivers every time documents like invoices, wage statements, and residency permits were ready for pickup. We built an automated outbound calling system powered by a VAPI voice agent and orchestrated in n8n, driven entirely from a Google Sheets backend. A single AI agent named Elliot handles four separate document workflows in Polish, Ukrainian, and English – verifying the driver's identity before sharing anything, delivering the notification, capturing whether they'll come in, and logging every outcome back to the right spreadsheet row. Drivers who don't show up within seven days are automatically re-queued for the next round, and inbound callbacks are handled by the same agent with the correct context already loaded. The result: zero manual dialing, full multilingual coverage, and complete call-outcome tracking across every contact attempt.",
    testimonial: {
      name: "David",
      role: "Fiverr client",
      quote:
        "Our team used to spend hours every week calling drivers about documents. Now it happens on its own - the system calls them in their own language, tracks who's coming in, and chases up anyone who doesn't show. We just tick a box in the spreadsheet. It's saved us an enormous amount of time.",
    },
  },
  {
    id: "gastamo",
    category: "automation",
    title: "Direct Hire Recruitment Automation",
    summary:
      "A German-language VAPI agent that calls every Facebook lead instantly, qualifies it, pitches the offer and emails candidate profiles, with up to nine automatic retries.",
    tags: ["Vapi", "n8n", "Lead Qualification", "Recruitment"],
    image: gastamoCard,
    cover: gastamoCover,
    doc: gastamoDoc,
    description:
      "Gastamo, a Polish recruitment agency placing Polish-speaking professionals into permanent roles across Germany, Austria, and Switzerland, was generating inbound leads through Facebook forms but losing momentum on the follow-up – every discovery call was handled differently, low-intent leads ate up sales time, and the flagship offer wasn't always pitched consistently. We built Kamil, a German-language AI outbound voice agent on VAPI with an n8n automation backend. Kamil calls every Facebook lead automatically, qualifies it with a natural sequence of questions – which roles, how many people, and by when – delivers a confident company introduction, presents the partnership offer, and triggers a follow-up email with candidate profiles before the call ends. Unanswered leads are re-queued automatically and retried up to nine times with tracked timestamps, so nothing slips through. Every call returns structured data – profession, headcount, start date, and a summary – and handles common objections consistently. The result: the cold discovery call runs entirely on its own, and the human team only steps in for leads that are already warm and qualified.",
    testimonial: {
      name: "Tomasz Wójcik",
      role: "Sales Manager, Gastamo",
      quote:
        "Our Facebook leads used to sit until someone had time to call, and by then half of them had gone cold. Now every single lead gets called the moment it comes in, qualified properly, and pitched the same way every time. By the time one of my reps picks up the phone, the person already knows who we are and what we offer. It's freed the team to do what they're best at - closing - instead of repeating the same opening questions all day.",
    },
  },
];

export const testimonials = projects
  .filter((project) => project.testimonial)
  .map((project) => ({
    ...project.testimonial,
    projectId: project.id,
    projectTitle: project.title,
  }));

export const stackGroups = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: <FaReact />, color: "#61dafb" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3d8fe0" },
      { name: "JavaScript", icon: <DiJavascript />, color: "#f7df1e" },
      { name: "Redux", icon: <BiLogoRedux />, color: "#9c7ae0" },
      { name: "Tailwind", icon: <SiTailwindcss />, color: "#38bdf8" },
      { name: "shadcn/ui", icon: <SiShadcnui />, color: "#ffffff" },
      { name: "Sass", icon: <FaSass />, color: "#e57fb0" },
      { name: "HTML", icon: <FaHtml5 />, color: "#f06529" },
      { name: "CSS", icon: <FaCss3 />, color: "#2f8fdc" },
    ],
  },
  {
    title: "Backend, Data & Tooling",
    items: [
      { name: "Node.js", icon: <FaNodeJs />, color: "#6cc24a" },
      { name: "Express", icon: <SiExpress />, color: "#ffffff" },
      { name: "FastAPI", icon: <SiFastapi />, color: "#05a38f" },
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "#6b9bdc" },
      { name: "MongoDB", icon: <BiLogoMongodb />, color: "#4db33d" },
      { name: "Supabase", icon: <SiSupabase />, color: "#3ecf8e" },
      { name: "Firebase", icon: <BiLogoFirebase />, color: "#ffca28" },
      { name: "Git", icon: <BiLogoGit />, color: "#f05032" },
      { name: "GitHub", icon: <AiFillGithub />, color: "#ffffff" },
      { name: "Postman", icon: <SiPostman />, color: "#ff6c37" },
    ],
  },
  {
    title: "AI / Machine Learning",
    items: [
      { name: "Python", icon: <SiPython />, color: "#ffd43b" },
      { name: "PyTorch", icon: <SiPytorch />, color: "#ee4c2c" },
      { name: "TensorFlow", icon: <SiTensorflow />, color: "#ff8f00" },
      { name: "Keras", icon: <SiKeras />, color: "#e33a3a" },
      { name: "Scikit-learn", icon: <SiScikitlearn />, color: "#f7931e" },
      { name: "Hugging Face", icon: <SiHuggingface />, color: "#ffd21e" },
      { name: "LangChain", icon: <SiLangchain />, color: "#7fd1b9" },
      { name: "NumPy", icon: <SiNumpy />, color: "#4dabcf" },
      { name: "Pandas", icon: <SiPandas />, color: "#e70488" },
      { name: "Plotly", icon: <SiPlotly />, color: "#7a76ff" },
      { name: "Jupyter", icon: <SiJupyter />, color: "#f37626" },
      { name: "Streamlit", icon: <SiStreamlit />, color: "#ff4b4b" },
    ],
  },
  {
    title: "Automation & Voice AI",
    items: [
      { name: "Vapi", icon: <VapiLogo />, color: "#62f6b5", wide: true },
      { name: "Retell AI", icon: <RetellLogo />, color: "#ffffff", wide: true },
      { name: "n8n", icon: <SiN8N />, color: "#ea4b71" },
      { name: "Make", icon: <SiMake />, color: "#b86bff" },
      { name: "Twilio", icon: <SiTwilio />, color: "#f22f46" },
      {
        name: "GoHighLevel",
        icon: <img src={goHighLevelIcon} alt="" loading="lazy" />,
      },
      { name: "OpenAI", icon: <SiOpenai />, color: "#ffffff" },
      { name: "Claude", icon: <SiClaude />, color: "#d97757" },
      { name: "CrewAI", icon: <SiCrewai />, color: "#ff5a50" },
      { name: "RAG", icon: <BsDiagram3 />, color: "#9fb4ff" },
      { name: "Prompt Engineering", icon: <TbPrompt />, color: "#c4b5fd" },
      { name: "Multi-Agent Systems", icon: <FaNetworkWired />, color: "#67e8f9" },
    ],
  },
];

export const stackCount = stackGroups.reduce(
  (total, group) => total + group.items.length,
  0
);
