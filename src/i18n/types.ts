// Type definitions for translations
export type Locale = 'en' | 'pl' | 'es' | 'de' | 'zh' | 'ar' | 'hi';

export interface QuizOption {
  id: string;
  label: string;
  description?: string;
}

export interface QuizQuestion {
  id: string;
  title: string;
  prompt: string;
  options: QuizOption[];
  correctId: string;
  explanation: string;
  severity: 'critical' | 'warning' | 'info';
}

export interface QuizTranslation {
  title: string;
  questions: QuizQuestion[];
}

export interface GuideTranslation {
  title: string;
  description: string;
  quiz?: QuizTranslation;
}

export interface Translations {
  aboutPage: {
    missionIntro: string;
    accessibility: string;
  };
  resourcesPage: Record<
    'learning' | 'nostrverse' | 'nostrCompass' | 'nostrWorkshop',
    { title: string; description: string }
  >;
  guides: {
    [guideId: string]: GuideTranslation;
  };
  ui: {
    search: {
      placeholder: string;
      noResults: string;
    };
    quiz: {
      loading: string;
      gradeTitle: string;
      scoreDisplay: string;
      conceptsMastered: string;
      nextSteps: string;
      perfectScore: string;
      reviewSections: string;
      retakeQuiz: string;
      questionCounter: string;
      backButton: string;
      nextButton: string;
      seeResults: string;
      severity: {
        critical: string;
        warning: string;
        info: string;
      };
      feedback: {
        correct: string;
        incorrect: string;
      };
    };
  };
  guidesPage?: {
    title: string;
    description: string;
    metaTitle: string;
    metaDescription: string;
    clearSearch: string;
  };
  skillLevels?: {
    beginner: {
      label: string;
      title: string;
      subtitle: string;
      description: string;
    };
    intermediate: {
      label: string;
      title: string;
      subtitle: string;
      description: string;
    };
    advanced: {
      label: string;
      title: string;
      subtitle: string;
      description: string;
    };
  };
  guideTopics?: {
    bitcoin: string;
    privacy: string;
    security: string;
    relays: string;
    tools: string;
    community: string;
  };
  guideCard?: {
    difficulty: {
      beginner: string;
      intermediate: string;
      advanced: string;
    };
    status: {
      completed: string;
      continueReading: string;
      startLearning: string;
    };
  };
  guideSection?: {
    startHere: string;
    complete: string;
    progressCount: string;
  };
  glossary?: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    noResults: string;
    quickReference: {
      title: string;
      npub: string;
      nsec: string;
      nip01: string;
      kind1: string;
    };
  };
}
