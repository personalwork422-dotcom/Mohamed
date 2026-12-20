export type TeacherProposal = {
  name: string;
  displayName: string;
  slug: string;
  area: string;
  subject: string;
  intakeYear: string;
  currentPresence: { title: string; detail: string }[];
  proposedFeatures: { number: string; title: string; detail: string }[];
  demoImages: string[];
  demoVideo?: string;
  phone: string;
  instagram?: string;
  email?: string;
};

export const pricing = {
  development: 40000,
  maintenance: 3000,
  currency: "EGP",
};

export const proposals: Record<string, TeacherProposal> = {
  "mohamed-ezzat": {
    name: "Mr. Mohamed Ezzat",
    displayName: "Mr. Ezzat",
    slug: "mohamed-ezzat",
    area: "Egypt",
    subject: "English",
    intakeYear: "2027",
    currentPresence: [
      {
        title: "Instagram is a key discovery channel",
        detail: "The supplied Instagram post introduces the English classes and communicates the offer to students.",
      },
      {
        title: "Enrollment starts with a direct contact",
        detail: "The post prominently displays a phone number, giving interested students a direct way to make an enquiry.",
      },
      {
        title: "The offer speaks to more than one student group",
        detail: "The post references both third-secondary and baccalaureate students for the 2027 intake.",
      },
    ],
    proposedFeatures: [
      {
        number: "01",
        title: "A clear home for your English courses",
        detail: "A focused website that explains the learning offer, who it is for, and how a student can get started.",
      },
      {
        number: "02",
        title: "A dedicated 2027 student journey",
        detail: "Organised entry points for the relevant student groups, with course information presented in a clear order.",
      },
      {
        number: "03",
        title: "Student learning area",
        detail: "A proposed private space for learning materials, recorded lessons, and progress information, based on the final requirements we agree on.",
      },
      {
        number: "04",
        title: "Simple enquiry and enrollment",
        detail: "Prominent WhatsApp contact and a structured enquiry path so students know exactly what to do next.",
      },
    ],
    demoImages: [],
    demoVideo: "/website-demo.mp4",
    phone: "01003011637",
    instagram: "https://www.instagram.com/moezzzat.73/",
  },
};

export function getProposal(slug: string): TeacherProposal | undefined {
  return proposals[slug];
}
