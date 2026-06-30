import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, auth } from '../config/firebase';
import { collection, doc, onSnapshot, setDoc, addDoc, deleteDoc, updateDoc, serverTimestamp, orderBy, query } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
// Types
export interface FormSubmission {
  id: string;
  date: string;
  studentName: string;
  classApplyingFor: string;
  parentName: string;
  mobileNumber: string;
  email: string;
  city: string;
  message: string;
  checked?: boolean;
}

export interface HeroImageCard {
  id: string;
  url: string;
  shape: 'circle' | 'blob' | 'hexagon' | 'rounded-rect';
  animation: 'float-slow' | 'float-fast' | 'parallax';
}

export interface ProgramCardData {
  id: string;
  title: string;
  description: string;
  iconName: string;
  imageUrl: string;
  link: string;
}

export interface FacilityCardData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface FacilityStat {
  id: string;
  value: string;
  label: string;
  iconName: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  officeHours: string;
}

export interface SocialLinks {
  facebook: string;
  twitter: string;
  instagram: string;
  linkedin: string;
}

export interface FooterLink {
  id: string;
  label: string;
  url: string;
}

export interface AboutFeature {
  title: string;
  description: string;
  iconName: string;
  colorClass: string;
}

export interface AboutData {
  yearsOfExcellence: string;
  visionBadge: string;
  title: string;
  description: string;
  imageUrl: string;
  features: AboutFeature[];
}

export interface TestimonialData {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface FAQData {
  question: string;
  answer: string;
}

export interface SiteContent {
  brandName: string;
  brandSubtitle: string;
  brandLogoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  admissionsOpenText: string;
  heroButtonText: string;
  heroLeftImages: HeroImageCard[];
  heroRightImages: HeroImageCard[];
  programs: ProgramCardData[];
  facilitiesCards: FacilityCardData[];
  facilitiesStats: FacilityStat[];
  facilitiesCTA: string;
  contactInfo: ContactInfo;
  mapUrl: string;
  socialLinks: SocialLinks;
  footerLinks: FooterLink[];
  aboutData: AboutData;
  testimonials: TestimonialData[];
  faqs: FAQData[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
}

interface SiteContextType {
  content: SiteContent;
  updateContent: (newContent: SiteContent) => Promise<void>;
  submissions: FormSubmission[];
  addSubmission: (submission: Omit<FormSubmission, 'id' | 'date'>) => Promise<void>;
  deleteSubmission: (id: string) => Promise<void>;
  updateSubmissionStatus: (id: string, checked: boolean) => Promise<void>;
  isAdmissionModalOpen: boolean;
  setAdmissionModalOpen: (isOpen: boolean) => void;
  isLoadingContent: boolean;
}

// Initial default content fallback
const defaultContent: SiteContent = {
  brandName: "VIVEKANANDA",
  brandSubtitle: "INTERNATIONAL SCHOOL",
  brandLogoUrl: "",
  seoTitle: "Vivekananda International School | Empowering Minds",
  seoDescription: "Vivekananda International School provides holistic education, state-of-the-art facilities, and strong moral values for students from Playgroup to Class 10th.",
  seoKeywords: "Vivekananda International School, best school, education, primary school, secondary school, admission",
  heroTitle: "VIVEKANANDA\nINTERNATIONAL\nSCHOOL",
  heroSubtitle: "Appointment for admission",
  admissionsOpenText: "Admissions open : Playgroup To Class 10th",
  heroButtonText: "APPLY FOR ADMISSION >",
  heroLeftImages: [
    { id: 'l1', url: '/images/school_building.png', shape: 'blob', animation: 'float-slow' },
    { id: 'l2', url: '/images/students_in_lab.png', shape: 'circle', animation: 'float-fast' },
    { id: 'l3', url: '/images/school_bus.png', shape: 'rounded-rect', animation: 'parallax' },
    { id: 'l4', url: '/images/school_building.png', shape: 'hexagon', animation: 'float-slow' }
  ],
  heroRightImages: [
    { id: 'r1', url: '/images/students_in_lab.png', shape: 'rounded-rect', animation: 'float-fast' },
    { id: 'r2', url: '/images/school_building.png', shape: 'hexagon', animation: 'float-slow' },
    { id: 'r3', url: '/images/school_bus.png', shape: 'blob', animation: 'parallax' },
    { id: 'r4', url: '/images/students_in_lab.png', shape: 'circle', animation: 'float-fast' }
  ],
  programs: [
    {
      id: 'p1',
      title: 'Playgroup & Pre-Primary',
      description: 'A joyful beginning with play-based learning to build confidence and social skills.',
      iconName: 'Baby',
      imageUrl: '/images/school_building.png',
      link: '#read-more'
    },
    {
      id: 'p2',
      title: 'Primary',
      description: 'Building strong fundamentals in academics, communication, and values.',
      iconName: 'Backpack',
      imageUrl: '/images/students_in_lab.png',
      link: '#read-more'
    },
    {
      id: 'p3',
      title: 'Middle School',
      description: 'Encouraging exploration, creativity, and a deeper understanding of concepts.',
      iconName: 'Microscope',
      imageUrl: '/images/school_bus.png',
      link: '#read-more'
    },
    {
      id: 'p4',
      title: 'Secondary',
      description: 'Preparing students for academic excellence and future opportunities.',
      iconName: 'GraduationCap',
      imageUrl: '/images/school_building.png',
      link: '#read-more'
    }
  ],
  facilitiesCards: [
    { id: 'f1', title: 'Sports Complex', description: 'World-class sports facilities to build strength, teamwork and champions.', imageUrl: '/images/school_bus.png' },
    { id: 'f2', title: 'Science Labs', description: 'Advanced labs sparking curiosity and hands-on innovation.', imageUrl: '/images/students_in_lab.png' },
    { id: 'f3', title: 'Library', description: 'A world of knowledge to inspire learning, focus and imagination.', imageUrl: '/images/school_building.png' },
    { id: 'f4', title: 'Computer Lab', description: 'Future-ready technology labs for coding, robotics and digital excellence.', imageUrl: '/images/students_in_lab.png' },
    { id: 'f5', title: 'Creative Arts', description: 'Dedicated spaces for painting, music, and dramatic arts.', imageUrl: '/images/school_building.png' },
    { id: 'f6', title: 'Auditorium', description: 'A massive 500-seater auditorium for events and performances.', imageUrl: '/images/school_bus.png' }
  ],
  facilitiesStats: [
    { id: 'fs1', value: '25+', label: 'Activities', iconName: 'Trophy' },
    { id: 'fs2', value: '10+', label: 'Sports', iconName: 'Users' },
    { id: 'fs3', value: '8+', label: 'Labs', iconName: 'MonitorPlay' },
    { id: 'fs4', value: '100%', label: 'Student Engagement', iconName: 'BookOpen' }
  ],
  facilitiesCTA: 'Tour Our Facilities',
  contactInfo: {
    address: '123 Education Lane, Knowledge City, 10001',
    phone: '+1 (555) 123-4567',
    email: 'admissions@vivekananda.edu',
    officeHours: 'Mon - Fri: 8:00 AM - 4:00 PM'
  },
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes+Square!5e0!3m2!1sen!2sus!4v1510579768150',
  socialLinks: {
    facebook: '#',
    twitter: '#',
    instagram: '#',
    linkedin: '#'
  },
  footerLinks: [
    { id: 'fl1', label: 'About Us', url: '#about' },
    { id: 'fl2', label: 'Admissions', url: '#admissions' },
    { id: 'fl3', label: 'Careers', url: '#careers' },
    { id: 'fl4', label: 'Contact', url: '#contact' }
  ],
  aboutData: {
    yearsOfExcellence: '25+',
    visionBadge: 'OUR VISION',
    title: 'Empowering Minds, Shaping Futures',
    description: 'At Vivekananda International School, we believe in providing a holistic education that goes beyond textbooks. Our mission is to foster a love for lifelong learning, instilling strong moral values, and preparing students to thrive in a rapidly evolving global society.',
    imageUrl: '/images/school_building.png',
    features: [
      { title: 'Academic Excellence', description: 'Rigorous curriculum designed for critical thinking.', iconName: 'Target', colorClass: 'green' },
      { title: 'Character Building', description: 'Focus on empathy, integrity, and social responsibility.', iconName: 'Heart', colorClass: 'yellow' },
      { title: 'Innovation & Creativity', description: 'Encouraging students to think outside the box.', iconName: 'Sparkles', colorClass: 'purple' }
    ]
  },
  testimonials: [
    { id: 't1', name: 'Priya Sharma', role: 'Parent of Grade 5 Student', content: 'The holistic approach to education at VIS is remarkable. My daughter has not only excelled academically but has also developed great confidence through their extracurricular programs.', rating: 5, avatar: 'P' },
    { id: 't2', name: 'Rahul Verma', role: 'Parent of Grade 8 Student', content: 'We are extremely happy with the tech-enabled learning and the dedication of the teachers. The science and robotics labs are genuinely world-class.', rating: 5, avatar: 'R' },
    { id: 't3', name: 'Anita Desai', role: 'Parent of Grade 2 Student', content: 'A safe, nurturing, and joyful environment! The play-based learning approach in the primary section has made my son love going to school every day.', rating: 5, avatar: 'A' }
  ],
  faqs: [
    { question: 'What is the admission process for new students?', answer: 'The admission process starts with filling out the Enquiry Form online or at our campus. Following this, an interaction session is scheduled with the principal, and a brief assessment is conducted for middle and secondary school students.' },
    { question: 'What are the school timings?', answer: 'For Pre-Primary, the timings are 8:30 AM to 12:30 PM. For Primary to Secondary classes, the school timings are 8:00 AM to 2:30 PM, Monday through Friday. Extra-curricular activities take place on Saturdays.' },
    { question: 'Do you provide transportation facilities?', answer: 'Yes, we provide safe and secure GPS-enabled bus services covering major routes across the city. Each bus has a trained driver and a female attendant.' },
    { question: 'What is the student-teacher ratio?', answer: 'We maintain a healthy student-teacher ratio of 25:1 to ensure personalized attention and better learning outcomes for every child.' },
    { question: 'Are there extracurricular activities available?', answer: 'Absolutely. We offer a wide range of activities including various sports, robotics, music, dance, art, and coding clubs to ensure holistic development.' }
  ]
};

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [isAdmissionModalOpen, setAdmissionModalOpen] = useState(false);
  const [isLoadingContent, setIsLoadingContent] = useState(true);

  // Real-time listener for Site Content
  useEffect(() => {
    // We store site content in a single document: site_content/main
    const contentRef = doc(db, 'site_content', 'main');
    const unsubscribe = onSnapshot(contentRef, (docSnap) => {
      if (docSnap.exists()) {
        setContent(docSnap.data() as SiteContent);
      } else {
        // If it doesn't exist yet, we can optionally create it here, but it's fine to just use default
        setContent(defaultContent);
      }
      setIsLoadingContent(false);
    }, (error) => {
      console.error("Error listening to site content:", error);
      setIsLoadingContent(false);
    });

    return () => unsubscribe();
  }, []);

  // Real-time listener for Submissions
  useEffect(() => {
    let unsubscribeSnap: (() => void) | undefined;
    
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        const q = query(collection(db, 'submissions'), orderBy('createdAt', 'desc'));
        unsubscribeSnap = onSnapshot(q, (snapshot) => {
          const subs: FormSubmission[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            subs.push({
              id: docSnap.id,
              date: data.createdAt ? new Date(data.createdAt.toMillis()).toISOString() : new Date().toISOString(),
              studentName: data.studentName,
              classApplyingFor: data.classApplyingFor,
              parentName: data.parentName,
              mobileNumber: data.mobileNumber,
              email: data.email || '',
              city: data.city,
              message: data.message || '',
              checked: data.checked || false
            });
          });
          setSubmissions(subs);
        }, (error) => {
          console.error("Error listening to submissions:", error);
        });
      } else {
        if (unsubscribeSnap) {
          unsubscribeSnap();
          unsubscribeSnap = undefined;
        }
        setSubmissions([]);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeSnap) unsubscribeSnap();
    };
  }, []);

  const updateContent = async (newContent: SiteContent) => {
    try {
      await setDoc(doc(db, 'site_content', 'main'), newContent);
    } catch (e) {
      console.error("Error updating content: ", e);
      alert("Failed to update content. Ensure Firebase is configured and you are logged in.");
    }
  };

  const addSubmission = async (sub: Omit<FormSubmission, 'id' | 'date'>) => {
    try {
      await addDoc(collection(db, 'submissions'), {
        ...sub,
        createdAt: serverTimestamp()
      });
    } catch (e) {
      console.error("Error adding submission: ", e);
      alert("Failed to submit. Please try again later.");
    }
  };

  const deleteSubmission = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'submissions', id));
    } catch (e) {
      console.error("Error deleting submission: ", e);
    }
  };

  const updateSubmissionStatus = async (id: string, checked: boolean) => {
    try {
      await updateDoc(doc(db, 'submissions', id), { checked });
    } catch (e) {
      console.error("Error updating submission status: ", e);
    }
  };

  return (
    <SiteContext.Provider value={{ 
      content, updateContent, 
      submissions, addSubmission, deleteSubmission, updateSubmissionStatus,
      isAdmissionModalOpen, setAdmissionModalOpen,
      isLoadingContent
    }}>
      {children}
    </SiteContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSiteContext = () => {
  const context = useContext(SiteContext);
  if (context === undefined) {
    throw new Error('useSiteContext must be used within a SiteProvider');
  }
  return context;
};
