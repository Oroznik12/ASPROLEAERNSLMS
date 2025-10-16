import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { VideoPlayer } from "@/components/VideoPlayer";
import { QuizQuestion } from "@/components/QuizQuestion";
import { ProgressBar } from "@/components/ProgressBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Video, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";

export default function CourseLearning() {
  const [currentLesson, setCurrentLesson] = useState(0);

  //todo: remove mock functionality - course lessons
  const lessons = [
    { id: 1, title: "Introduction to Project Management", type: "video", duration: "12 min" },
    { id: 2, title: "Project Lifecycle Overview", type: "video", duration: "18 min" },
    { id: 3, title: "Quiz: Fundamentals", type: "quiz", duration: "10 min" },
    { id: 4, title: "Stakeholder Management", type: "video", duration: "22 min" },
    { id: 5, title: "Study Materials", type: "document", duration: "PDF" },
  ];

  const handleNext = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
      console.log("Next lesson:", lessons[currentLesson + 1].title);
    }
  };

  const handlePrevious = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1);
      console.log("Previous lesson:", lessons[currentLesson - 1].title);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2" data-testid="text-course-title">
            PMP Certification Training
          </h1>
          <ProgressBar value={35} label="Overall Progress" id="course" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="content" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="content" data-testid="tab-content">
                  <Video className="h-4 w-4 mr-2" />
                  Content
                </TabsTrigger>
                <TabsTrigger value="quiz" data-testid="tab-quiz">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Quiz
                </TabsTrigger>
                <TabsTrigger value="resources" data-testid="tab-resources">
                  <FileText className="h-4 w-4 mr-2" />
                  Resources
                </TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="mt-6">
                <VideoPlayer
                  title={lessons[currentLesson].title}
                  id="current"
                />
                <div className="mt-6 flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentLesson === 0}
                    data-testid="button-previous"
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={currentLesson === lessons.length - 1}
                    data-testid="button-next"
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="quiz" className="mt-6 space-y-6">
                <QuizQuestion
                  question="What is the primary role of a project manager?"
                  options={[
                    "To perform all project tasks",
                    "To lead and manage the project team to achieve objectives",
                    "To approve the project budget",
                    "To hire team members",
                  ]}
                  correctAnswer={1}
                  explanation="A project manager's primary role is to lead and manage the project team, ensuring objectives are met within constraints."
                  id="1"
                />
                <QuizQuestion
                  question="Which document defines the project scope and objectives?"
                  options={[
                    "Project Plan",
                    "Project Charter",
                    "Risk Register",
                    "Stakeholder Analysis",
                  ]}
                  correctAnswer={1}
                  explanation="The Project Charter formally authorizes a project and documents initial requirements, stakeholders, and objectives."
                  id="2"
                />
              </TabsContent>

              <TabsContent value="resources" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Course Materials</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      "PMBOK Guide 7th Edition - Chapter 1",
                      "Project Management Framework",
                      "Stakeholder Engagement Templates",
                      "Risk Assessment Worksheet",
                    ].map((resource, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="w-full justify-start"
                        data-testid={`button-resource-${index}`}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        {resource}
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Course Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {lessons.map((lesson, index) => (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      setCurrentLesson(index);
                      console.log("Selected lesson:", lesson.title);
                    }}
                    className={`w-full text-left p-3 rounded-md transition-colors ${
                      currentLesson === index
                        ? "bg-primary text-primary-foreground"
                        : "hover-elevate"
                    }`}
                    data-testid={`button-lesson-${index}`}
                  >
                    <div className="flex items-start gap-2">
                      {lesson.type === "video" && <Video className="h-4 w-4 mt-1" />}
                      {lesson.type === "quiz" && <BookOpen className="h-4 w-4 mt-1" />}
                      {lesson.type === "document" && <FileText className="h-4 w-4 mt-1" />}
                      <div className="flex-1">
                        <p className="text-sm font-medium">{lesson.title}</p>
                        <p className={`text-xs ${currentLesson === index ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                          {lesson.duration}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
