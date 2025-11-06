import {
  ArrowLeftIcon,
  BriefcaseIcon,
  HelpCircleIcon,
  HomeIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AnimatedCircularProgress = ({ 
  value, 
  color,
  trailColor = "#e7e7e7"
}: { 
  value: number; 
  color: string;
  trailColor?: string;
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(value);
    }, 100);

    return () => clearTimeout(timer);
  }, [value]);

  return (
    <CircularProgressbar
      value={progress}
      text={`${value}%`}
      styles={buildStyles({
        pathTransitionDuration: 1.5,
        pathColor: color,
        textColor: "#333333",
        trailColor: trailColor,
        textSize: "20px",
        strokeLinecap: "round",
      })}
    />
  );
};

const languageData = [
  {
    language: "English",
    overallScore: "85%",
    progressValue: 85,
    progressColor: "#4286f2",
    proficiency: "7.0",
    proficiencyLabel: "IELTS",
    scoreDetails: [
      {
        label: "Speaking",
        score: "6.5",
        icon: "/figmaAssets/solar-user-speak-broken.svg",
      },
      {
        label: "Listening",
        score: "7.0",
        icon: "/figmaAssets/fa-assistive-listening-systems.svg",
      },
      {
        label: "Reading",
        score: "7.5",
        icon: "/figmaAssets/icon-park-outline-read-book.svg",
      },
      {
        label: "Writing",
        score: "6.5",
        icon: "/figmaAssets/streamline-freehand-edit-pen-write-paper.svg",
      },
    ],
    matchScore: "92%",
    matchProgress: 94,
    verificationItems: [],
    bgColor: "bg-[#f8fffc]",
    scoreBg: "bg-[#f0f7fe]",
  },
  {
    language: "German",
    overallScore: "65%",
    progressValue: 65,
    progressColor: "#d78bb7",
    proficiency: "AI Basic",
    proficiencyLabel: "Level",
    scoreDetails: [],
    matchScore: "Confirmed",
    matchProgress: 76,
    verificationItems: [
      { text: "Basic greetings and introductions", verified: true },
      { text: "Motivation to improve shown", verified: true },
      { text: "Numbers and simple phrases", verified: true },
      { text: "Limited conversational ability", verified: false },
    ],
    bgColor: "bg-white",
    scoreBg: "bg-[#f0f7fe]",
  },
];

const admissionData = {
  overallScore: "87.5%",
  confidenceLevel: "High",
  reasons: [
    {
      title: "Strong Academic & Professional Profile",
      description:
        "Combination of relevant education from prestigious institution (IIT Delhi) and practical experience at recognized companies (TCS, HUL) indicates high likelihood of program success.",
      icon: "/figmaAssets/group-427319770.png",
    },
    {
      title: "Moderate Program-Goal Alignment",
      description:
        "Clear understanding of Operational Excellence concepts and well-articulated career path shows genuine interest and commitment. High potential for post-graduation employment in Germany.",
      icon: "/figmaAssets/group-427319771.png",
    },
    {
      title: "German Language Development Needed",
      description:
        "Current A1 level meets minimum requirements but requires significant improvement to reach B2 target. Recommend enrollment in intensive German course.",
      icon: "/figmaAssets/group-427319772.png",
    },
  ],
};

const experienceData = [
  {
    company: "Tata Consultancy Services",
    companyShort: "TCS",
    role: "Junior Process Analyst",
    duration: "Jan 2024 - Present",
    responsibilities: [
      "Process optimization and workflow analysis",
      "Data collection and KPI monitoring",
      "Lean Six Sigma project participation",
      "Quality assurance documentation",
    ],
    status: "Verified",
    bgColor: "bg-[#c74634]",
  },
  {
    company: "Hindustan Unilever Limited",
    companyShort: "HUL",
    role: "Operations Intern",
    duration: "Jun 2023 - Dec 2023",
    responsibilities: [
      "Supply chain optimization",
      "Production line efficiency analysis",
      "ISO standards compliance",
    ],
    status: "Verified",
    bgColor: "bg-[#d5d78b]",
  },
];

const programKnowledgeData = [
  {
    title: "Understanding of Operational Excellence Program",
    explanation:
      "Demonstrates solid understanding of core concepts including Lean, Six Sigma, and continuous improvement methodologies. Correctly identified key modules: Quality Management, Supply Chain Optimization, and Digital Transformation.",
    number: "1",
    bgColor: "bg-[#3471c7]",
  },
  {
    title: "Motivation for Choosing This Program",
    explanation:
      "Strong alignment between career goals and program offerings. Expressed genuine interest in German manufacturing excellence and Industry 4.0 applications. Clear vision of applying knowledge in automotive or manufacturing sector.",
    number: "2",
    bgColor: "bg-[#d78bb7]",
  },
  {
    title: "Career Goals & Future Plans",
    explanation:
      "Well-defined 5-year plan to become Operations Manager in multinational manufacturing firm. Interest in staying in Germany post-graduation for practical experience. Long-term goal of implementing operational excellence in Indian manufacturing sector.",
    number: "3",
    bgColor: "bg-[#6b974f]",
  },
];

const academicData = [
  {
    title: "Undergraduate Performance",
    explanation:
      "B.Tech in Industrial Engineering from IIT Delhi. Strong foundation in operations research, statistics, and production planning. Relevant coursework in quality control and supply chain management.",
    status: "GPA - 3.7/4",
    statusType: "gpa",
    number: "1",
    bgColor: "bg-[#3471c7]",
  },
  {
    title: "Technical Skills",
    explanation:
      "Proficient in: Excel (Advanced), Python (Intermediate), SAP (Basic), Minitab (Intermediate), AutoCAD (Basic). Demonstrated practical application during interview assessment.",
    status: "Verified",
    statusType: "verified",
    number: "2",
    bgColor: "bg-[#d78bb7]",
  },
  {
    title: "Analytical Thinking",
    explanation:
      "Successfully solved case study on production line optimization during interview. Showed systematic problem-solving approach and data-driven decision making.",
    status: "Moderate",
    statusType: "moderate",
    number: "3",
    bgColor: "bg-[#6b974f]",
  },
  {
    title: "Extracurricular & Leadership",
    explanation:
      "President of Operations Club at university. Led team of 5 in National Case Competition (2nd place). Volunteer experience in process improvement for NGO.",
    status: "Active",
    statusType: "active",
    number: "4",
    bgColor: "bg-[#97864f]",
  },
];

const chatMessages = [
  {
    sender: "Octo",
    message:
      "Hello! I'm Octo your AI assistant. You can ask me anything about Rohit Dhamne's experience, skills, or background. How can I help you evaluate this candidate?",
    time: "08:30 AM",
    isUser: false,
  },
  {
    sender: "You",
    message: "Can you please tell me more about his education background?",
    time: "08:31 AM",
    isUser: true,
  },
  {
    sender: "Octo",
    message:
      "Hello! I'm Octo your AI assistant. You can ask me anything about Rohit Dhamne's experience, skills, or background. How can I help you evaluate this candidate?",
    time: "08:31 AM",
    isUser: false,
  },
  {
    sender: "You",
    message: "Can you please tell me more about his education background?",
    time: "08:31 AM",
    isUser: true,
  },
];

const sidebarItems = [
  { icon: HomeIcon, label: "Home", active: true },
  { icon: BriefcaseIcon, label: "Jobs", active: false },
  { icon: UsersIcon, label: "Candidates", active: false },
  { icon: HelpCircleIcon, label: "Support", active: false },
  { icon: SettingsIcon, label: "Settings", active: false },
];

const tabItems = [
  { label: "Language Proficiency Assessment", value: "language" },
  { label: "Admission Recommendation", value: "admission" },
  { label: "Professional Experience", value: "experience" },
  { label: "Program Knowledge", value: "program" },
  { label: "Academic Background", value: "academic" },
];

export const ScCuratedPage = (): JSX.Element => {
  return (
    <div className="bg-[#fcfcfc] w-full min-h-screen flex overflow-x-hidden">
      <aside className="w-[105px] h-screen bg-[linear-gradient(180deg,rgba(66,134,242,1)_0%,rgba(52,167,83,1)_100%)] flex flex-col items-center py-8 fixed left-0 top-0">
        <img
          className="w-[166px] h-11 object-cover mb-16"
          alt="Logo"
          src="/figmaAssets/logo-tm-1.png"
        />

        <nav className="flex flex-col gap-8 flex-1">
          {sidebarItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-1.5">
              <div
                className={`w-[89px] h-[87px] rounded-lg flex items-center justify-center ${item.active ? "bg-[#ffffff26]" : ""}`}
              >
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <div
                className={`[font-family:'Poppins',Helvetica] text-white text-xs text-center tracking-[0.24px] leading-[normal] ${item.active ? "font-extrabold" : "font-normal"}`}
              >
                {item.label}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      <main className="ml-[105px] flex-1 p-8">
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="h-auto gap-1 px-2.5 py-1 rounded-3xl"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-xs tracking-[0.24px] underline">
                Back to candidate list
              </span>
            </Button>
            <img className="w-5 h-5" alt="Group" src="/figmaAssets/group.png" />
            <span className="[font-family:'Poppins',Helvetica] font-medium text-[#333333] text-xs tracking-[0.24px]">
              Candidate Profile
            </span>
          </div>

          <div className="flex items-center gap-4">
            <img
              className="w-8 h-8"
              alt="Notification"
              src="/figmaAssets/mingcute-notification-line.svg"
            />
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src="/figmaAssets/mask-group-3.png" />
                <AvatarFallback>TS</AvatarFallback>
              </Avatar>
              <div>
                <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-xs tracking-[0.24px]">
                  Tanya Sharma
                </div>
                <div className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs tracking-[0.24px]">
                  Client
                </div>
              </div>
            </div>
          </div>
        </header>

        <Card className="mb-6 bg-[#f0f7fe] border-[#d3d3d3] rounded-[12px_12px_0px_0px]">
          <CardContent className="p-8">
            <div className="flex items-start gap-6">
              <Avatar className="w-[72px] h-[72px]">
                <AvatarImage src="/figmaAssets/mask-group-2.png" />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <h1 className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-xl tracking-[0.40px] underline mb-1.5">
                  Elizabeth Reid
                </h1>
                <div className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-sm tracking-[0] mb-1.5">
                  <span className="font-bold">
                    Master's in Operational Excellence
                  </span>
                  <span>&nbsp;&nbsp;|&nbsp;&nbsp;Hof University</span>
                </div>
                <div className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-sm tracking-[0]">
                  elizabeth.reid@domainname.com
                </div>
              </div>

              <div className="flex gap-3">
                <Badge className="h-auto gap-1.5 px-2.5 py-[11px] bg-[#cfffec] border-[#bbcee4] shadow-[-3px_-3px_6px_#ffffff,4px_4px_8px_#c5d7e899] hover:bg-[#cfffec]">
                  <img
                    className="w-[18px] h-[18px]"
                    alt="Tick"
                    src="/figmaAssets/teenyicons-tick-circle-solid.svg"
                  />
                  <span className="[font-family:'Poppins',Helvetica] font-medium text-[#588573] text-xs">
                    Interview Completed
                  </span>
                </Badge>
                <Badge className="h-auto gap-1.5 px-2.5 py-[11px] bg-[#f9eab1] border-[#bbcee4] shadow-[-3px_-3px_6px_#ffffff,4px_4px_8px_#c5d7e899] hover:bg-[#f9eab1]">
                  <img
                    className="w-[18px] h-[18px]"
                    alt="Vector"
                    src="/figmaAssets/vector-1.svg"
                  />
                  <span className="[font-family:'Poppins',Helvetica] font-medium text-[#be7e10] text-xs">
                    Evaluation Pending
                  </span>
                </Badge>
              </div>
            </div>

            <div className="flex gap-8 mt-6">
              <div className="flex items-center gap-[9px]">
                <img
                  className="w-4 h-4"
                  alt="Location"
                  src="/figmaAssets/tdesign-location-filled.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-sm">
                  <span className="font-bold">Location:</span> Bengaluru, India
                </span>
              </div>
              <div className="flex items-center gap-[9px]">
                <img
                  className="w-4 h-4"
                  alt="Graduation"
                  src="/figmaAssets/tdesign-location-filled.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-sm">
                  <span className="font-bold">Graduation:</span> B.Tech in
                  Industrial Engineering
                </span>
              </div>
              <div className="flex items-center gap-3.5">
                <img
                  className="w-4 h-4"
                  alt="Applied"
                  src="/figmaAssets/tdesign-money-filled.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-sm">
                  <span className="font-bold">Applied:</span> 30 Sep, 2025
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="language" className="mb-6">
          <TabsList className="w-full bg-[#f0f7fe] border border-[#d3d3d3] rounded-[0px_0px_12px_12px] h-[54px] justify-start gap-8 px-8">
            {tabItems.map((tab, index) => (
              <TabsTrigger
                key={index}
                value={tab.value}
                className="[font-family:'Poppins',Helvetica] text-[#333333] text-[13px] data-[state=active]:text-[#0146b1] data-[state=active]:font-bold data-[state=active]:border-b-2 data-[state=active]:border-[#0146b1] rounded-none"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <section className="mb-6">
          <h2 className="[font-family:'DM_Sans',Helvetica] font-bold text-[#333333] text-xl tracking-[0] mb-6">
            Language Proficiency Assessment
          </h2>

          <div className="flex flex-col gap-6">
            {languageData.map((lang, index) => (
              <Card
                key={index}
                className={`${lang.bgColor} border-[#e7e7e7] rounded-xl`}
              >
                <CardContent className="p-8">
                  <div className="mb-6">
                    <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-base">
                      {lang.language}
                    </h3>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex flex-col gap-4" style={{ minWidth: '200px' }}>
                      <div className="bg-white rounded-md border border-[#e7e7e7] p-4 flex flex-col items-center justify-center">
                        <div className="[font-family:'Poppins',Helvetica] font-semibold text-black text-xs text-center mb-2">
                          {lang.scoreDetails.length > 0 ? "Overall Score" : "Proficiency"}
                        </div>
                        <div className="w-[131px] h-[131px]">
                          <AnimatedCircularProgress
                            value={lang.progressValue}
                            color={lang.progressColor}
                          />
                        </div>
                      </div>

                      <div className="bg-white rounded-md border border-[#e7e7e7] p-4 flex items-center justify-between">
                        <div className="[font-family:'Poppins',Helvetica] font-semibold text-[#333333] text-sm">
                          {lang.proficiencyLabel}
                        </div>
                        <Badge className="h-auto px-3 py-1.5 rounded-3xl bg-[linear-gradient(83deg,rgba(39,123,255,1)_0%,rgba(2,32,255,1)_100%)] hover:bg-[linear-gradient(83deg,rgba(39,123,255,1)_0%,rgba(2,32,255,1)_100%)]">
                          <span className="[font-family:'Poppins',Helvetica] font-bold text-white text-sm">
                            {lang.proficiency}
                          </span>
                        </Badge>
                      </div>
                    </div>

                    <div className="flex-1">
                      <Card className="bg-white border-[#e7e7e7] rounded-md mb-6">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div className="[font-family:'Poppins',Helvetica] font-semibold text-black text-sm">
                              {lang.scoreDetails.length > 0 
                                ? "Certificate vs Interview Match" 
                                : "Proficiency Level Verification"}
                            </div>
                            <Badge className="h-auto px-3 py-2 bg-[#cfffec] border-[#bbcee4] shadow-[-3px_-3px_6px_#ffffff,4px_4px_8px_#c5d7e899] hover:bg-[#cfffec]">
                              <span className="[font-family:'Poppins',Helvetica] font-semibold text-black text-base">
                                {lang.matchScore}
                              </span>
                            </Badge>
                          </div>
                          <div className="bg-[#f2f2f2] rounded h-5">
                            <div
                              className="h-[15px] mt-[3px] ml-1.5 rounded bg-[linear-gradient(90deg,rgba(66,134,242,1)_0%,rgba(111,222,249,1)_100%)]"
                              style={{ width: `${lang.matchProgress}%` }}
                            />
                          </div>
                        </CardContent>
                      </Card>

                      {lang.scoreDetails.length > 0 && (
                        <div className="grid grid-cols-4 gap-4">
                          {lang.scoreDetails.map((detail, idx) => (
                            <div
                              key={idx}
                              className="bg-[#f0f7fe] rounded-lg border border-[#e7e7e7] p-4"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <div className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                                  {detail.label}
                                </div>
                                <img
                                  className="w-6 h-6"
                                  alt={detail.label}
                                  src={detail.icon}
                                />
                              </div>
                              <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                                {detail.score}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {lang.scoreDetails.length === 0 && (
                        <div className="grid grid-cols-2 gap-4">
                          {lang.verificationItems.map((item, idx) => (
                            <div
                              key={idx}
                              className="bg-[#f0f0f0] rounded-lg border border-[#e7e7e7] p-4 flex items-center justify-between"
                            >
                              <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-sm">
                                {item.text}
                              </span>
                              {item.verified ? (
                                <img
                                  className="w-[18px] h-[18px] flex-shrink-0"
                                  alt="Verified"
                                  src="/figmaAssets/teenyicons-tick-circle-solid.svg"
                                />
                              ) : (
                                <img
                                  className="w-5 h-5 flex-shrink-0"
                                  alt="Warning"
                                  src="/figmaAssets/heroicons-solid-exclamation.svg"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="[font-family:'DM_Sans',Helvetica] font-bold text-[#333333] text-xl tracking-[0]">
              Admission Recommendation
            </h2>
            <Button className="h-auto gap-1.5 p-2.5 bg-[#588573] hover:bg-[#588573]/90 rounded-[100px] border border-[#bbcee4] shadow-[-3px_-3px_6px_#ffffff,4px_4px_8px_#c5d7e899]">
              <img
                className="w-8 h-8"
                alt="Check"
                src="/figmaAssets/ci-wavy-check.svg"
              />
              <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-base">
                Accept
              </span>
            </Button>
          </div>

          <div className="grid grid-cols-[1fr_460px] gap-6">
            <Card className="bg-[#f8fffc] border-[#e7e7e7] rounded-xl">
              <CardContent className="p-8">
                <Card className="bg-white border-[#e7e7e7] rounded-lg mb-6">
                  <CardContent className="p-6">
                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-sm mb-4">
                      Key Reasons
                    </h3>

                    {admissionData.reasons.map((reason, index) => (
                      <div key={index}>
                        <div className="flex gap-4 mb-4">
                          <img
                            className="w-10 h-10"
                            alt="Icon"
                            src={reason.icon}
                          />
                          <div className="flex-1">
                            <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#333333] text-[13px] mb-2">
                              {reason.title}
                            </h4>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs leading-[normal]">
                              {reason.description}
                            </p>
                          </div>
                        </div>
                        {index < admissionData.reasons.length - 1 && (
                          <Separator className="my-4" />
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#e3faef] rounded-lg border border-[#e7e7e7] p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <img
                        className="w-6 h-6"
                        alt="Score"
                        src="/figmaAssets/material-symbols-light-readiness-score-outline.svg"
                      />
                      <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                        Overall Score
                      </span>
                    </div>
                    <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                      {admissionData.overallScore}
                    </div>
                  </div>
                  <div className="bg-[#e4faef] rounded-lg border border-[#e7e7e7] p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <img
                        className="w-[23px] h-[23px] object-cover"
                        alt="Confidence"
                        src="/figmaAssets/self-confidence-1.png"
                      />
                      <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                        Confidence Level
                      </span>
                    </div>
                    <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                      {admissionData.confidenceLevel}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-[#e7e7e7] rounded-xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <img
                    className="w-[46px] h-[46px]"
                    alt="AI"
                    src="/figmaAssets/ix-ai.svg"
                  />
                  <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-xl tracking-[0.40px]">
                    Ask Octo
                  </h3>
                </div>

                <ScrollArea className="h-[400px] mb-4">
                  <div className="space-y-4 pr-4">
                    {chatMessages.map((msg, index) => (
                      <div
                        key={index}
                        className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
                      >
                        <div className="max-w-[422px]">
                          <div className="flex items-center gap-2 mb-1">
                            {!msg.isUser && (
                              <>
                                <img
                                  className="w-5 h-5"
                                  alt="Octo"
                                  src="/figmaAssets/ix-ai.svg"
                                />
                                <span className="[font-family:'Poppins',Helvetica] font-bold text-[#757575] text-sm">
                                  Octo
                                </span>
                              </>
                            )}
                            {msg.isUser && (
                              <>
                                <Avatar className="w-6 h-6">
                                  <AvatarImage src="/figmaAssets/mask-group-1.png" />
                                  <AvatarFallback>You</AvatarFallback>
                                </Avatar>
                                <span className="[font-family:'Poppins',Helvetica] font-bold text-[#0f3f62] text-sm">
                                  You
                                </span>
                              </>
                            )}
                            <span className="[font-family:'Poppins',Helvetica] font-medium italic text-[#333333] text-[13px]">
                              {msg.time}
                            </span>
                          </div>
                          <div
                            className={`${msg.isUser ? "bg-[#deebff]" : "bg-[#f2f2f2]"} rounded-xl p-4`}
                          >
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs">
                              {msg.message}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="relative">
                  <div className="bg-white rounded-xl border border-[#bcbcbc] shadow-[2px_2px_12px_#00000026] p-4 flex items-center gap-4">
                    <img
                      className="w-3.5 h-3.5"
                      alt="Search"
                      src="/figmaAssets/group-6.png"
                    />
                    <Input
                      placeholder="Ask here"
                      className="flex-1 border-0 [font-family:'DM_Sans',Helvetica] font-normal text-[#8695a0] text-sm focus-visible:ring-0"
                    />
                    <Separator orientation="vertical" className="h-5" />
                    <img
                      className="w-6 h-6"
                      alt="Mic"
                      src="/figmaAssets/weui-mike-filled.svg"
                    />
                    <Button className="h-auto gap-1 px-2.5 py-1 bg-[#277aff] hover:bg-[#277aff]/90 rounded-md">
                      <span className="[font-family:'Poppins',Helvetica] font-medium text-white text-xs tracking-[0.24px]">
                        Ask Octo
                      </span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="[font-family:'DM_Sans',Helvetica] font-bold text-[#333333] text-xl tracking-[0] mb-6">
            Professional Experience Verification
          </h2>

          <Card className="bg-white border-[#e7e7e7] rounded-xl">
            <CardContent className="p-6">
              <div className="bg-[#f3f3f3] rounded-[12px_12px_0px_0px] border border-[#e7e7e7] p-4 mb-4">
                <div className="grid grid-cols-[200px_180px_180px_1fr_120px] gap-4">
                  <div className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0f3f62] text-sm">
                    Company
                  </div>
                  <div className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0f3f62] text-sm">
                    Role Played
                  </div>
                  <div className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0f3f62] text-sm">
                    Duration
                  </div>
                  <div className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0f3f62] text-sm">
                    Key Responsibilities
                  </div>
                  <div className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0f3f62] text-sm">
                    Status
                  </div>
                </div>
              </div>

              {experienceData.map((exp, index) => (
                <div key={index}>
                  <div className="grid grid-cols-[200px_180px_180px_1fr_120px] gap-4 py-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 ${exp.bgColor} rounded-[20px] border border-[#ededed] flex items-center justify-center`}
                      >
                        <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-[13px]">
                          {exp.companyShort}
                        </span>
                      </div>
                      <div className="[font-family:'Poppins',Helvetica] font-semibold text-[#333333] text-sm">
                        {exp.company}
                      </div>
                    </div>
                    <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm flex items-center">
                      {exp.role}
                    </div>
                    <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm flex items-center">
                      {exp.duration}
                    </div>
                    <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs leading-[22px]">
                      {exp.responsibilities.map((resp, idx) => (
                        <div key={idx}>• {resp}</div>
                      ))}
                    </div>
                    <div className="flex items-center">
                      <Badge className="h-auto gap-1.5 p-1 bg-[#c4f3e1] rounded-[40px] hover:bg-[#c4f3e1]">
                        <img
                          className="w-[18px] h-[18px]"
                          alt="Verified"
                          src="/figmaAssets/teenyicons-tick-circle-solid.svg"
                        />
                        <span className="[font-family:'Poppins',Helvetica] font-medium text-[#333333] text-[13px]">
                          {exp.status}
                        </span>
                      </Badge>
                    </div>
                  </div>
                  {index < experienceData.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-[#f0f7fe] rounded-lg border border-[#e7e7e7] p-4">
              <div className="flex items-center gap-2 mb-2">
                <img
                  className="w-6 h-6"
                  alt="Score"
                  src="/figmaAssets/material-symbols-light-readiness-score-outline.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                  Overall Score
                </span>
              </div>
              <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                95.0%
              </div>
            </div>
            <div className="bg-[#f0f7fe] rounded-lg border border-[#e7e7e7] p-4">
              <div className="flex items-center gap-2 mb-2">
                <img
                  className="w-6 h-6"
                  alt="Experience"
                  src="/figmaAssets/iconamoon-briefcase-light.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                  Total Experience
                </span>
              </div>
              <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                1.5 Years
              </div>
            </div>
            <div className="bg-[#f0f7fe] rounded-lg border border-[#e7e7e7] p-4">
              <div className="flex items-center gap-2 mb-2">
                <img
                  className="w-6 h-6"
                  alt="Relevance"
                  src="/figmaAssets/stash-target.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                  Relevance Score
                </span>
              </div>
              <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                High
              </div>
            </div>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="[font-family:'DM_Sans',Helvetica] font-bold text-[#333333] text-xl tracking-[0] mb-6">
            Program Knowledge & Motivation
          </h2>

          <Card className="bg-white border-[#e7e7e7] rounded-xl">
            <CardContent className="p-6">
              <div className="bg-[#f3f3f3] rounded-[12px_12px_0px_0px] border border-[#e7e7e7] p-4 mb-4">
                <div className="grid grid-cols-[300px_1fr] gap-4">
                  <div className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0f3f62] text-sm">
                    Title
                  </div>
                  <div className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0f3f62] text-sm">
                    Explanation
                  </div>
                </div>
              </div>

              {programKnowledgeData.map((item, index) => (
                <div key={index}>
                  <div className="grid grid-cols-[300px_1fr] gap-4 py-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 ${item.bgColor} rounded-[20px] border border-[#ededed] flex items-center justify-center`}
                      >
                        <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-[13px]">
                          {item.number}
                        </span>
                      </div>
                      <div className="[font-family:'Poppins',Helvetica] font-semibold text-[#333333] text-[13px]">
                        {item.title}
                      </div>
                    </div>
                    <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs leading-[22px]">
                      {item.explanation}
                    </div>
                  </div>
                  {index < programKnowledgeData.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-[#f0f7fe] rounded-lg border border-[#e7e7e7] p-4">
              <div className="flex items-center gap-2 mb-2">
                <img
                  className="w-6 h-6"
                  alt="Score"
                  src="/figmaAssets/material-symbols-light-readiness-score-outline.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                  Overall Score
                </span>
              </div>
              <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                95.0%
              </div>
            </div>
            <div className="bg-[#f0f7fe] rounded-lg border border-[#e7e7e7] p-4">
              <div className="flex items-center gap-2 mb-2">
                <img
                  className="w-[22px] h-[22px]"
                  alt="Research"
                  src="/figmaAssets/healthicons-integrated-data-and-research-outline.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                  Program Research Depth
                </span>
              </div>
              <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                1.5 Years
              </div>
            </div>
            <div className="bg-[#f0f7fe] rounded-lg border border-[#e7e7e7] p-4">
              <div className="flex items-center gap-2 mb-2">
                <img
                  className="w-6 h-6"
                  alt="Goal"
                  src="/figmaAssets/stash-target.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                  Goal Clarity
                </span>
              </div>
              <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                Very High
              </div>
            </div>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="[font-family:'DM_Sans',Helvetica] font-bold text-[#333333] text-xl tracking-[0] mb-6">
            Academic Background & Readiness
          </h2>

          <Card className="bg-white border-[#e7e7e7] rounded-xl">
            <CardContent className="p-6">
              <div className="bg-[#f3f3f3] rounded-[12px_12px_0px_0px] border border-[#e7e7e7] p-4 mb-4">
                <div className="grid grid-cols-[300px_1fr] gap-4">
                  <div className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0f3f62] text-sm">
                    Title
                  </div>
                  <div className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0f3f62] text-sm">
                    Explanation
                  </div>
                </div>
              </div>

              {academicData.map((item, index) => (
                <div key={index}>
                  <div className="grid grid-cols-[300px_1fr_120px] gap-4 py-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 ${item.bgColor} rounded-[20px] border border-[#ededed] flex items-center justify-center`}
                      >
                        <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-[13px]">
                          {item.number}
                        </span>
                      </div>
                      <div className="[font-family:'Poppins',Helvetica] font-semibold text-[#333333] text-[13px]">
                        {item.title}
                      </div>
                    </div>
                    <div className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs leading-[22px]">
                      {item.explanation}
                    </div>
                    <div className="flex items-center">
                      {item.statusType === "gpa" && (
                        <Badge className="h-auto gap-1.5 p-1 bg-[#c4f3e1] rounded-[40px] hover:bg-[#c4f3e1]">
                          <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-[13px]">
                            GPA -
                          </span>
                          <span className="[font-family:'Poppins',Helvetica] font-normal text-transparent text-base">
                            <span className="font-bold text-[#333333]">
                              3.7
                            </span>
                            <span className="text-[#5e5e5e] text-xs">/4</span>
                          </span>
                        </Badge>
                      )}
                      {item.statusType === "verified" && (
                        <Badge className="h-auto gap-1.5 p-1 bg-[#c4f3e1] rounded-[40px] hover:bg-[#c4f3e1]">
                          <img
                            className="w-[18px] h-[18px]"
                            alt="Verified"
                            src="/figmaAssets/teenyicons-tick-circle-solid.svg"
                          />
                          <span className="[font-family:'Poppins',Helvetica] font-medium text-[#333333] text-[13px]">
                            Verified
                          </span>
                        </Badge>
                      )}
                      {item.statusType === "moderate" && (
                        <Badge className="h-auto gap-1.5 p-1 bg-[#f3f0c5] rounded-[40px] hover:bg-[#f3f0c5]">
                          <span className="[font-family:'Poppins',Helvetica] font-medium text-[#333333] text-[13px]">
                            Moderate
                          </span>
                        </Badge>
                      )}
                      {item.statusType === "active" && (
                        <Badge className="h-auto gap-1.5 p-1 bg-[#c4f3e1] rounded-[40px] hover:bg-[#c4f3e1]">
                          <span className="[font-family:'Poppins',Helvetica] font-medium text-[#333333] text-[13px]">
                            Active
                          </span>
                        </Badge>
                      )}
                    </div>
                  </div>
                  {index < academicData.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4 mt-6">
            <div className="bg-[#f0f7fe] rounded-lg border border-[#e7e7e7] p-4">
              <div className="flex items-center gap-2 mb-2">
                <img
                  className="w-6 h-6"
                  alt="Score"
                  src="/figmaAssets/material-symbols-light-readiness-score-outline.svg"
                />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#333333] text-xs">
                  Overall Score
                </span>
              </div>
              <div className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-base">
                88.0%
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-center gap-2 mt-8">
          <img
            className="w-[81px] h-[22px]"
            alt="Group"
            src="/figmaAssets/group-427319992.png"
          />
        </div>
      </main>
    </div>
  );
};
