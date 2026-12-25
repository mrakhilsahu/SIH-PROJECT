import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import QuizTypeSelector from './components/QuizTypeSelector';
import QuizProgress from './components/QuizProgress';
import QuestionCard from './components/QuestionCard';
import QuizNavigation from './components/QuizNavigation';
import QuizResults from './components/QuizResults';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AssessmentQuiz = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('selection'); // selection, quiz, results
  const [selectedQuizType, setSelectedQuizType] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(2700); // 45 minutes in seconds
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [quizResults, setQuizResults] = useState(null);

  // Mock quiz data
  const quizData = {
    aptitude: {
      title: 'Aptitude Assessment',
      duration: 2700, // 45 minutes
      questions: [
        {
          id: 1,
          category: 'Logical Reasoning',
          text: 'If all roses are flowers and some flowers are red, which of the following conclusions is definitely true?',
          description: 'Choose the most logical conclusion based on the given statements.',
          options: [
            { id: 'a', text: 'All roses are red', description: 'This cannot be concluded from the given statements' },
            { id: 'b', text: 'Some roses are red', description: 'This is possible but not definite' },
            { id: 'c', text: 'No roses are red', description: 'This contradicts the possibility' },
            { id: 'd', text: 'None of the above can be concluded', description: 'This is the most logical answer' }
          ],
          instructions: 'Read the statements carefully and choose the most logical conclusion.',
          correctAnswer: 'd'
        },
        {
          id: 2,
          category: 'Numerical Ability',
          text: 'A train travels 240 km in 3 hours. At the same speed, how long will it take to travel 400 km?',
          description: 'Calculate the time required based on the given speed.',
          options: [
            { id: 'a', text: '4 hours', description: 'Check your calculation' },
            { id: 'b', text: '5 hours', description: 'This is the correct answer' },
            { id: 'c', text: '6 hours', description: 'This is too long' },
            { id: 'd', text: '4.5 hours', description: 'Close but not correct' }
          ],
          instructions: 'First calculate the speed, then find the time for 400 km.',
          correctAnswer: 'b'
        },
        {
          id: 3,
          category: 'Pattern Recognition',
          text: 'What comes next in the sequence: 2, 6, 12, 20, 30, ?',
          description: 'Identify the pattern and find the next number.',
          options: [
            { id: 'a', text: '40', description: 'Check the pattern again' },
            { id: 'b', text: '42', description: 'This follows the pattern correctly' },
            { id: 'c', text: '38', description: 'This breaks the pattern' },
            { id: 'd', text: '44', description: 'This is too high' }
          ],
          instructions: 'Look for the difference between consecutive numbers.',
          correctAnswer: 'b'
        }
      ]
    },
    personality: {
      title: 'Personality Assessment',
      duration: 1800, // 30 minutes
      questions: [
        {
          id: 1,
          category: 'Work Style',
          text: 'When working on a group project, you prefer to:',
          description: 'Choose the option that best describes your natural tendency.',
          options: [
            { id: 'a', text: 'Take the lead and organize the team', description: 'Leadership-oriented approach' },
            { id: 'b', text: 'Contribute ideas and support others', description: 'Collaborative approach' },
            { id: 'c', text: 'Focus on your specific tasks independently', description: 'Independent work style' },
            { id: 'd', text: 'Help resolve conflicts and maintain harmony', description: 'Mediator role' }
          ],
          instructions: 'Be honest about your natural preferences, not what you think is expected.'
        },
        {
          id: 2,
          category: 'Communication',
          text: 'In social situations, you typically:',
          description: 'Reflect on your usual behavior in social settings.',
          options: [
            { id: 'a', text: 'Enjoy meeting new people and starting conversations', description: 'Extroverted tendency' },
            { id: 'b', text: 'Prefer talking to people you already know well', description: 'Selective social interaction' },
            { id: 'c', text: 'Listen more than you speak', description: 'Introverted tendency' },
            { id: 'd', text: 'Adapt your behavior based on the situation', description: 'Flexible social style' }
          ],
          instructions: 'Think about your most comfortable and natural social behavior.'
        }
      ]
    }
  };

  // Auto-save functionality
  useEffect(() => {
    const saveProgress = () => {
      const progressData = {
        quizType: selectedQuizType,
        currentQuestion,
        answers,
        timeRemaining,
        timestamp: new Date()?.toISOString()
      };
      localStorage.setItem('quizProgress', JSON.stringify(progressData));
    };

    if (currentStep === 'quiz') {
      const interval = setInterval(saveProgress, 30000); // Save every 30 seconds
      return () => clearInterval(interval);
    }
  }, [selectedQuizType, currentQuestion, answers, timeRemaining, currentStep]);

  // Timer functionality
  useEffect(() => {
    if (currentStep === 'quiz' && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [currentStep, timeRemaining]);

  // Load saved progress
  useEffect(() => {
    const savedProgress = localStorage.getItem('quizProgress');
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      const timeDiff = new Date() - new Date(progress.timestamp);
      
      // If saved within last 24 hours, restore progress
      if (timeDiff < 24 * 60 * 60 * 1000) {
        setSelectedQuizType(progress?.quizType);
        setCurrentQuestion(progress?.currentQuestion);
        setAnswers(progress?.answers);
        setTimeRemaining(progress?.timeRemaining);
        if (progress?.quizType) {
          setCurrentStep('quiz');
        }
      }
    }
  }, []);

  const handleSelectQuizType = (type) => {
    setSelectedQuizType(type);
    setTimeRemaining(quizData?.[type]?.duration || 2700);
  };

  const handleStartQuiz = () => {
    setCurrentStep('quiz');
    setCurrentQuestion(1);
    setAnswers({});
  };

  const handleAnswerSelect = (answerId) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: answerId
    }));
  };

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleNext = () => {
    const totalQuestions = quizData?.[selectedQuizType]?.questions?.length || 0;
    
    if (currentQuestion < totalQuestions) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handleSaveAndExit = async () => {
    setIsSaving(true);
    
    // Simulate save operation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSaving(false);
    navigate('/student-dashboard');
  };

  const handleSubmitQuiz = () => {
    // Calculate results (mock implementation)
    const totalQuestions = quizData?.[selectedQuizType]?.questions?.length || 0;
    const answeredQuestions = Object.keys(answers)?.length;
    const score = Math.round((answeredQuestions / totalQuestions) * 85); // Mock score
    
    const mockResults = {
      quizType: selectedQuizType === 'aptitude' ? 'Aptitude Assessment' : 'Personality Assessment',
      score: score,
      percentile: 78,
      strengths: [
        {
          title: 'Analytical Thinking',
          description: 'Strong ability to break down complex problems and find logical solutions'
        },
        {
          title: 'Pattern Recognition',
          description: 'Excellent at identifying trends and patterns in data and information'
        },
        {
          title: 'Communication Skills',
          description: 'Effective at expressing ideas clearly and understanding others'
        },
        {
          title: 'Team Collaboration',
          description: 'Works well with others and contributes positively to group dynamics'
        }
      ],
      careerMatches: [
        {
          title: 'Software Engineer',
          field: 'Technology',
          matchPercentage: 92,
          growthRate: 'High'
        },
        {
          title: 'Data Analyst',
          field: 'Analytics',
          matchPercentage: 88,
          growthRate: 'Very High'
        },
        {
          title: 'Product Manager',
          field: 'Business',
          matchPercentage: 85,
          growthRate: 'High'
        }
      ],
      personalityTraits: selectedQuizType === 'personality' ? [
        { name: 'Extraversion', score: 72 },
        { name: 'Conscientiousness', score: 85 },
        { name: 'Openness', score: 78 },
        { name: 'Agreeableness', score: 68 }
      ] : null,
      recommendations: [
        'Consider pursuing engineering or technology-related fields based on your analytical strengths',
        'Explore internship opportunities in data analysis or software development',
        'Develop your leadership skills through group projects and team activities',
        'Consider taking advanced mathematics and computer science courses'
      ],
      completedAt: new Date()?.toISOString()
    };

    setQuizResults(mockResults);
    setCurrentStep('results');
    
    // Clear saved progress
    localStorage.removeItem('quizProgress');
  };

  const handlePlayAudio = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-IN';
      speechSynthesis.speak(utterance);
    }
  };

  const handleRetakeQuiz = () => {
    setCurrentStep('selection');
    setSelectedQuizType(null);
    setCurrentQuestion(1);
    setAnswers({});
    setQuizResults(null);
  };

  const handleViewDetailedReport = () => {
    // Navigate to detailed report page (would be implemented)
    navigate('/student-dashboard');
  };

  const handleExploreCareers = () => {
    navigate('/career-exploration');
  };

  const currentQuizData = selectedQuizType ? quizData?.[selectedQuizType] : null;
  const currentQuestionData = currentQuizData?.questions?.find(q => q?.id === currentQuestion);
  const totalQuestions = currentQuizData?.questions?.length || 0;
  const selectedAnswer = answers?.[currentQuestion] || null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {currentStep === 'selection' && (
          <QuizTypeSelector
            onSelectQuizType={handleSelectQuizType}
            selectedType={selectedQuizType}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {currentStep === 'quiz' && currentQuestionData && (
          <div className="space-y-6">
            {/* Voice Toggle */}
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Icon name="Volume2" size={18} color="var(--color-muted-foreground)" />
                <span className="font-caption text-sm text-muted-foreground">Voice Assistant</span>
                <button
                  onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                  className={`
                    relative w-12 h-6 rounded-full transition-colors duration-200
                    ${isVoiceEnabled ? 'bg-primary' : 'bg-muted'}
                  `}
                >
                  <div className={`
                    absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200
                    ${isVoiceEnabled ? 'translate-x-7' : 'translate-x-1'}
                  `} />
                </button>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/student-dashboard')}
                iconName="X"
              >
                Exit Quiz
              </Button>
            </div>

            <QuizProgress
              currentQuestion={currentQuestion}
              totalQuestions={totalQuestions}
              timeRemaining={timeRemaining}
              isTimerActive={true}
            />

            <QuestionCard
              question={currentQuestionData}
              selectedAnswer={selectedAnswer}
              onAnswerSelect={handleAnswerSelect}
              isVoiceEnabled={isVoiceEnabled}
              onPlayAudio={handlePlayAudio}
            />

            <QuizNavigation
              currentQuestion={currentQuestion}
              totalQuestions={totalQuestions}
              selectedAnswer={selectedAnswer}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onSaveAndExit={handleSaveAndExit}
              isFirstQuestion={currentQuestion === 1}
              isLastQuestion={currentQuestion === totalQuestions}
              isSaving={isSaving}
            />
          </div>
        )}

        {currentStep === 'results' && quizResults && (
          <QuizResults
            results={quizResults}
            onRetakeQuiz={handleRetakeQuiz}
            onViewDetailedReport={handleViewDetailedReport}
            onExploreCareers={handleExploreCareers}
          />
        )}
      </main>
    </div>
  );
};

export default AssessmentQuiz;