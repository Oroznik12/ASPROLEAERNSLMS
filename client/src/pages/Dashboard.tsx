import { Navbar } from "@/components/Navbar";
import { CourseCard } from "@/components/CourseCard";
import { StatsCard } from "@/components/StatsCard";
import { AssignmentCard } from "@/components/AssignmentCard";
import { ProgressBar } from "@/components/ProgressBar";
import { BookOpen, Clock, Award, CheckCircle } from "lucide-react";
import pmpImage from "@assets/stock_images/project_management_p_fd56ea56.jpg";
import baImage from "@assets/stock_images/business_analysis_da_7a449b98.jpg";

export default function Dashboard() {
  //todo: remove mock functionality - enrolled courses
  const enrolledCourses = [
    {
      id: "pmp",
      title: "PMP Certification Training",
      description: "Master project management with our comprehensive PMP certification course",
      image: pmpImage,
      duration: "40 hours",
      students: 2500,
      rating: 4.8,
      price: 599,
      category: "Project Management",
    },
    {
      id: "cbap",
      title: "Business Analysis CBAP",
      description: "Become a certified business analyst with hands-on training",
      image: baImage,
      duration: "35 hours",
      students: 1800,
      rating: 4.7,
      price: 549,
      category: "Business Analysis",
    },
  ];

  //todo: remove mock functionality - assignments data
  const assignments = [
    {
      title: "Project Charter Development",
      description: "Create a comprehensive project charter for a hypothetical IT project",
      dueDate: "Oct 15, 2024",
      status: "pending" as const,
      id: "1",
    },
    {
      title: "Stakeholder Analysis Report",
      description: "Analyze stakeholders and create a communication plan",
      dueDate: "Oct 10, 2024",
      status: "submitted" as const,
      id: "2",
    },
    {
      title: "Risk Management Plan",
      description: "Identify and assess project risks with mitigation strategies",
      dueDate: "Oct 5, 2024",
      status: "graded" as const,
      grade: 92,
      id: "3",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-dashboard-title">
            My Dashboard
          </h1>
          <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
            Track your progress and continue learning
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatsCard icon={BookOpen} value="2" label="Active Courses" id="active" />
          <StatsCard icon={Clock} value="12.5h" label="Learning Time" id="time" />
          <StatsCard icon={Award} value="0" label="Certificates" id="certs" />
          <StatsCard icon={CheckCircle} value="8/12" label="Quizzes Passed" id="quizzes" />
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6" data-testid="text-enrolled-title">
            My Courses
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {enrolledCourses.map((course) => (
              <div key={course.id}>
                <CourseCard {...course} />
                <div className="mt-4">
                  <ProgressBar value={65} label="Course Progress" id={course.id} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6" data-testid="text-assignments-title">
            Assignments
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assignments.map((assignment) => (
              <AssignmentCard key={assignment.id} {...assignment} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
