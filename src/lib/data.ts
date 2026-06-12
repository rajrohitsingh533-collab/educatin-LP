import {
  Atom,
  Stethoscope,
  GraduationCap,
  Landmark,
  Briefcase,
  Banknote,
  TrainFront,
  MonitorSmartphone,
  Mic2,
  Users,
  Trophy,
  Sparkles,
  Clock,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Results", href: "#results" },
  { label: "Faculty", href: "#faculty" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export const COURSE_CATEGORIES = [
  "All",
  "Engineering",
  "Medical",
  "Civil Services",
  "Govt. Jobs",
  "Skills",
] as const;

export type CourseCategory = (typeof COURSE_CATEGORIES)[number];

export const COURSES = [
  {
    slug: "jee",
    title: "JEE Main & Advanced",
    tag: "Engineering",
    category: "Engineering" as CourseCategory,
    desc: "Crack JEE with concept-first physics, math & chemistry mastery.",
    students: "8,400+",
    duration: "08 hr 15 mins",
    lectures: "240 Lectures",
    rating: 4.9,
    instructor: "Prof. Rajeev Iyer",
    instructorPhoto: "/image/avatar-men-85.jpg",
    image:
      "/image/course-jee.jpg",
    icon: Atom,
  },
  {
    slug: "neet",
    title: "NEET-UG Foundation",
    tag: "Medical",
    category: "Medical" as CourseCategory,
    desc: "Premier biology, physics & chemistry coaching by AIIMS alumni.",
    students: "6,200+",
    duration: "10 hr 30 mins",
    lectures: "280 Lectures",
    rating: 4.9,
    instructor: "Dr. Meera Nair",
    instructorPhoto: "/image/avatar-women-72.jpg",
    image:
      "/image/course-neet.jpg",
    icon: Stethoscope,
  },
  {
    slug: "cuet",
    title: "CUET-UG Mastery",
    tag: "University",
    category: "Civil Services" as CourseCategory,
    desc: "Score high in CUET with adaptive practice across every domain.",
    students: "4,800+",
    duration: "06 hr 20 mins",
    lectures: "180 Lectures",
    rating: 4.8,
    instructor: "Ms. Kavya Bhat",
    instructorPhoto: "/image/avatar-women-26.jpg",
    image:
      "/image/course-cuet.jpg",
    icon: GraduationCap,
  },
  {
    slug: "upsc",
    title: "UPSC Civil Services",
    tag: "Civil Services",
    category: "Civil Services" as CourseCategory,
    desc: "Prelims to Mains with daily answer writing & current affairs.",
    students: "3,100+",
    duration: "12 hr 10 mins",
    lectures: "320 Lectures",
    rating: 4.8,
    instructor: "Mr. Sandeep Yadav",
    instructorPhoto: "/image/avatar-men-38.jpg",
    image:
      "/image/course-upsc.jpg",
    icon: Landmark,
  },
  {
    slug: "ssc",
    title: "SSC CGL · CHSL · MTS",
    tag: "Govt. Jobs",
    category: "Govt. Jobs" as CourseCategory,
    desc: "Speed, accuracy & strategy built into every class.",
    students: "5,600+",
    duration: "07 hr 45 mins",
    lectures: "210 Lectures",
    rating: 4.7,
    instructor: "Mr. Sandeep Yadav",
    instructorPhoto: "/image/avatar-men-38.jpg",
    image:
      "/image/course-ssc.jpg",
    icon: Briefcase,
  },
  {
    slug: "banking",
    title: "Banking — IBPS / SBI",
    tag: "Govt. Jobs",
    category: "Govt. Jobs" as CourseCategory,
    desc: "PO, Clerk, RBI Grade B with sectional tests & mock interviews.",
    students: "4,200+",
    duration: "06 hr 50 mins",
    lectures: "190 Lectures",
    rating: 4.7,
    instructor: "Ms. Kavya Bhat",
    instructorPhoto: "/image/avatar-women-26.jpg",
    image:
      "/image/course-banking.jpg",
    icon: Banknote,
  },
  {
    slug: "railway",
    title: "Railway RRB NTPC · GD",
    tag: "Govt. Jobs",
    category: "Govt. Jobs" as CourseCategory,
    desc: "NTPC, Group D, ALP & JE — weekly performance reviews.",
    students: "3,900+",
    duration: "05 hr 30 mins",
    lectures: "160 Lectures",
    rating: 4.7,
    instructor: "Mr. Sandeep Yadav",
    instructorPhoto: "/image/avatar-men-38.jpg",
    image:
      "/image/course-railway.jpg",
    icon: TrainFront,
  },
  {
    slug: "computer",
    title: "Computer Skills · DCA",
    tag: "Skills",
    category: "Skills" as CourseCategory,
    desc: "MS Office, Tally, ADCA & web design — industry certification.",
    students: "2,700+",
    duration: "04 hr 20 mins",
    lectures: "120 Lectures",
    rating: 4.8,
    instructor: "Mr. Arjun Khanna",
    instructorPhoto: "/image/avatar-men-64.jpg",
    image:
      "/image/course-computer.jpg",
    icon: MonitorSmartphone,
  },
  {
    slug: "spoken-english",
    title: "Spoken English Pro",
    tag: "Skills",
    category: "Skills" as CourseCategory,
    desc: "Fluency, grammar & confident communication.",
    students: "5,300+",
    duration: "03 hr 50 mins",
    lectures: "95 Lectures",
    rating: 4.9,
    instructor: "Ms. Kavya Bhat",
    instructorPhoto: "/image/avatar-women-26.jpg",
    image:
      "/image/course-spoken-english.jpg",
    icon: Mic2,
  },
] as const;

export const FEATURES = [
  {
    title: "Experienced Faculty",
    desc: "IITians, doctors & senior educators with 10+ years of teaching expertise.",
    icon: "GraduationCap",
  },
  {
    title: "Personalized Mentorship",
    desc: "1-on-1 mentors who track your progress and craft a study plan that fits.",
    icon: "Users",
  },
  {
    title: "Doubt Solving",
    desc: "24×7 doubt support — chat, voice & live sessions until concepts click.",
    icon: "MessageCircleQuestion",
  },
  {
    title: "Daily Tests",
    desc: "Topic-wise tests, weekly mocks & full-length exams with detailed analysis.",
    icon: "FileCheck2",
  },
  {
    title: "Recorded Classes",
    desc: "Unlimited replays of every lecture — learn at your own pace, anywhere.",
    icon: "Video",
  },
  {
    title: "Performance Tracking",
    desc: "Live dashboards on accuracy, speed and rank percentile — week over week.",
    icon: "LineChart",
  },
  {
    title: "Career Guidance",
    desc: "Stream selection, college counselling & strategy from domain experts.",
    icon: "Compass",
  },
  {
    title: "Placement Support",
    desc: "Resume workshops, mock interviews and recruiter network for skill courses.",
    icon: "Briefcase",
  },
] as const;

export const RESULTS = [
  {
    name: "Aarav Mehta",
    rank: "AIR 27",
    exam: "JEE Advanced 2024",
    score: "335 / 360",
    photo: "/image/avatar-men-32.jpg",
    quote: "Mentors made the toughest topics click. Tests every Sunday kept me sharp.",
  },
  {
    name: "Ishita Sharma",
    rank: "AIR 14",
    exam: "NEET-UG 2024",
    score: "705 / 720",
    photo: "/image/avatar-women-44.jpg",
    quote: "The biology faculty literally rewrote NCERT in a way I'll never forget.",
  },
  {
    name: "Rohit Verma",
    rank: "AIR 89",
    exam: "UPSC CSE 2023",
    score: "Selected — IAS",
    photo: "/image/avatar-men-45.jpg",
    quote: "Answer writing reviews every single day — that's what made the difference.",
  },
  {
    name: "Priya Nair",
    rank: "Selected",
    exam: "SBI PO 2024",
    score: "Top 0.3% percentile",
    photo: "/image/avatar-women-68.jpg",
    quote: "From banking aspirant to officer in 9 months — surreal but earned.",
  },
  {
    name: "Karan Kapoor",
    rank: "AIR 142",
    exam: "JEE Main 2024",
    score: "99.97 percentile",
    photo: "/image/avatar-men-76.jpg",
    quote: "Performance dashboard told me what to fix — coaches did the rest.",
  },
  {
    name: "Anjali Singh",
    rank: "Selected",
    exam: "SSC CGL 2024",
    score: "Rank 6 — Inspector",
    photo: "/image/avatar-women-22.jpg",
    quote: "Mock interviews were brutally honest and exactly what I needed.",
  },
  {
    name: "Devansh Gupta",
    rank: "AIR 312",
    exam: "NEET-UG 2024",
    score: "682 / 720",
    photo: "/image/avatar-men-12.jpg",
    quote: "Doubt sessions at midnight saved my chemistry. No kidding.",
  },
  {
    name: "Sneha Reddy",
    rank: "Selected",
    exam: "RBI Grade B 2024",
    score: "Officer — Phase III",
    photo: "/image/avatar-women-55.jpg",
    quote: "Strategic mocks + ESI insights — that combo cracked it for me.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Riya Saxena",
    role: "JEE Aspirant",
    photo: "/image/avatar-women-65.jpg",
    rating: 5,
    text:
      "Faculty are world-class. Concept revision pods, doubt clinics, and the app dashboard — I've never seen this level of structure.",
  },
  {
    name: "Mr. Anil Saxena",
    role: "Parent of Riya",
    photo: "/image/avatar-men-41.jpg",
    rating: 5,
    text:
      "Weekly parent reports kept us in the loop. My daughter's confidence has tripled in just one term.",
  },
  {
    name: "Vihaan Patel",
    role: "NEET Aspirant",
    photo: "/image/avatar-men-29.jpg",
    rating: 5,
    text:
      "I had given up on biology. The mentor turned that around with daily mini-tests and feedback. Unmatched.",
  },
  {
    name: "Mrs. Sunita Verma",
    role: "Parent of UPSC aspirant",
    photo: "/image/avatar-women-33.jpg",
    rating: 5,
    text:
      "We finally found coaching that treats students as individuals, not as a batch number.",
  },
  {
    name: "Naina Joshi",
    role: "Banking aspirant",
    photo: "/image/avatar-women-77.jpg",
    rating: 5,
    text:
      "The mock series gave me real exam-day temperament. Cleared SBI PO on first attempt.",
  },
  {
    name: "Aditya Rao",
    role: "SSC aspirant",
    photo: "/image/avatar-men-56.jpg",
    rating: 5,
    text:
      "The shortcut techniques are pure gold. Time management is no longer my weakness.",
  },
] as const;

export const FACULTY = [
  {
    name: "Dr. Ananya Krishnan",
    subject: "Physics — JEE/NEET",
    qual: "Ph.D. IISc",
    exp: "16 yrs",
    photo: "/image/avatar-women-79.jpg",
  },
  {
    name: "Prof. Rajeev Iyer",
    subject: "Mathematics — JEE",
    qual: "M.Tech IIT Bombay",
    exp: "18 yrs",
    photo: "/image/avatar-men-85.jpg",
  },
  {
    name: "Dr. Meera Nair",
    subject: "Biology — NEET",
    qual: "MBBS, MD AIIMS",
    exp: "12 yrs",
    photo: "/image/avatar-women-72.jpg",
  },
  {
    name: "Mr. Arjun Khanna",
    subject: "Chemistry — JEE/NEET",
    qual: "M.Sc. IIT Delhi",
    exp: "14 yrs",
    photo: "/image/avatar-men-64.jpg",
  },
  {
    name: "Ms. Kavya Bhat",
    subject: "English & Reasoning",
    qual: "M.A. JNU",
    exp: "10 yrs",
    photo: "/image/avatar-women-26.jpg",
  },
  {
    name: "Mr. Sandeep Yadav",
    subject: "GS & Polity — UPSC/SSC",
    qual: "Ex-IAS interviewee",
    exp: "11 yrs",
    photo: "/image/avatar-men-38.jpg",
  },
] as const;

export const STATS = [
  { value: 25000, suffix: "+", label: "Students Mentored", icon: Users },
  { value: 5000, suffix: "+", label: "Final Selections", icon: Trophy },
  { value: 95, suffix: "%", label: "Success Rate", icon: Sparkles },
  { value: 15, suffix: "+", label: "Years of Excellence", icon: Clock },
] as const;

export const FAQS = [
  {
    q: "What is the admission process?",
    a: "Fill the inquiry form or book a free counseling session. Our advisor evaluates your goals, recommends a batch, and shares a personalized study plan. Pay the registration fee online or at the centre to confirm your seat.",
  },
  {
    q: "How is the fee structure designed?",
    a: "Fees vary by course, mode (online/offline) and duration. Transparent, all-inclusive pricing with no hidden costs. Easy EMI options are available and merit scholarships of up to 100% for qualifying students.",
  },
  {
    q: "Do you offer online classes?",
    a: "Yes. Every course runs in three flexible modes — Classroom, Hybrid and Pure Online. Live HD classes, recorded replays, doubt clinics and the same faculty roster regardless of mode.",
  },
  {
    q: "What study material is included?",
    a: "Printed modules, daily practice problems, chapter-wise tests, full-length mocks, NCERT integration kits and access to our digital library — all included in the course fee.",
  },
  {
    q: "How does faculty support work?",
    a: "Each student is assigned a personal mentor. Schedule 1-on-1 sessions, send doubts through the app, or drop in during open doubt hours. Average doubt resolution: under 4 hours.",
  },
  {
    q: "What is the refund policy?",
    a: "Full refund within the first 7 days, no questions asked. After that, pro-rata refunds based on classes attended for up to 30 days. Detailed policy is shared at enrolment.",
  },
] as const;

export const TRUST_LOGOS = [
  "IIT Alumni",
  "AIIMS Faculty",
  "DU Partner",
  "ISRO Network",
  "NSDC Aligned",
  "Microsoft Learn",
  "Google for Education",
  "Coursera Partner",
] as const;
