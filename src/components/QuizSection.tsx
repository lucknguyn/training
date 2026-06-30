"use client";

import { useState, useCallback } from "react";
import {
  CheckCircle,
  XCircle,
  RotateCcw,
  Eye,
  Play,
  Trophy,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { quizzes, QuizQuestion } from "@/data/quizzes";

type QuizMode = "review" | "quiz";

export default function QuizSection() {
  const [mode, setMode] = useState<QuizMode>("review");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  const handleAnswer = (questionId: number, answer: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setExpandedQuestion(null);
  };

  const score = submitted
    ? quizzes.filter((q) => answers[q.id] === q.correctAnswer).length
    : 0;

  return (
    <section id="quiz" className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="section-title">Review Questions — Buổi 2</h2>
          <p className="section-subtitle">
            Ôn tập kiến thức đã học qua {quizzes.length} câu hỏi
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <button
            onClick={() => {
              setMode("review");
              handleReset();
            }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              mode === "review"
                ? "bg-cham-navy text-white shadow-md"
                : "bg-white text-cham-gray-500 border border-cham-gray-200 hover:border-cham-navy"
            }`}
          >
            <Eye size={16} />
            Review mode
          </button>
          <button
            onClick={() => {
              setMode("quiz");
              handleReset();
            }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              mode === "quiz"
                ? "bg-cham-red text-white shadow-md"
                : "bg-white text-cham-gray-500 border border-cham-gray-200 hover:border-cham-red"
            }`}
          >
            <Play size={16} />
            Quiz mode
          </button>
        </div>

        {/* Score (quiz mode, submitted) */}
        {mode === "quiz" && submitted && (
          <div className="card-static p-6 mb-6 text-center animate-scale-in">
            <Trophy size={32} className="text-cham-yellow mx-auto mb-2" />
            <h3 className="text-2xl font-black text-cham-navy mb-1">
              {score}/{quizzes.length}
            </h3>
            <p className="text-sm text-cham-gray-500 mb-4">
              {score === quizzes.length
                ? "Xuất sắc! 🎉 Bạn đã trả lời đúng tất cả!"
                : score >= quizzes.length * 0.7
                ? "Tốt lắm! 👏 Hãy ôn lại các câu sai nhé."
                : "Cần ôn tập thêm 💪 Hãy xem lại nội dung đào tạo."}
            </p>
            <button onClick={handleReset} className="btn-secondary">
              <RotateCcw size={14} />
              Làm lại
            </button>
          </div>
        )}

        {/* Questions */}
        <div className="space-y-3">
          {quizzes.map((question, index) => (
            <QuizQuestionCard
              key={question.id}
              question={question}
              index={index}
              mode={mode}
              selectedAnswer={answers[question.id]}
              submitted={submitted}
              isExpanded={expandedQuestion === question.id}
              onToggle={() =>
                setExpandedQuestion(
                  expandedQuestion === question.id ? null : question.id
                )
              }
              onAnswer={handleAnswer}
            />
          ))}
        </div>

        {/* Submit button (quiz mode) */}
        {mode === "quiz" && !submitted && (
          <div className="text-center mt-8">
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length < quizzes.length}
              className={`btn-primary text-base px-8 py-3 ${
                Object.keys(answers).length < quizzes.length
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              <CheckCircle size={18} />
              Nộp bài ({Object.keys(answers).length}/{quizzes.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function QuizQuestionCard({
  question,
  index,
  mode,
  selectedAnswer,
  submitted,
  isExpanded,
  onToggle,
  onAnswer,
}: {
  question: QuizQuestion;
  index: number;
  mode: QuizMode;
  selectedAnswer?: string;
  submitted: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  onAnswer: (id: number, answer: string) => void;
}) {
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="border border-cham-gray-100 rounded-xl overflow-hidden bg-white">
      {/* Question header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-cham-gray-50 transition-colors cursor-pointer"
      >
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold ${
            mode === "quiz" && submitted
              ? isCorrect
                ? "bg-emerald-100 text-emerald-600"
                : "bg-red-100 text-red-600"
              : "bg-cham-red/10 text-cham-red"
          }`}
        >
          {mode === "quiz" && submitted ? (
            isCorrect ? (
              <CheckCircle size={16} />
            ) : (
              <XCircle size={16} />
            )
          ) : (
            index + 1
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-cham-navy text-sm pr-4">
            {question.question}
          </h4>
          {question.needsConfirmation && (
            <span className="inline-flex items-center gap-1 text-xs text-amber-600 mt-1">
              <AlertTriangle size={10} />
              Cần xác nhận đáp án
            </span>
          )}
        </div>

        {isExpanded ? (
          <ChevronUp size={16} className="text-cham-gray-400 shrink-0" />
        ) : (
          <ChevronDown size={16} className="text-cham-gray-400 shrink-0" />
        )}
      </button>

      {/* Expanded content */}
      {isExpanded && (
        <div className="px-4 pb-4 animate-fade-in">
          <div className="space-y-2 pl-11">
            {question.options.map((option, i) => {
              const isSelected = selectedAnswer === option;
              const isCorrectOption = option === question.correctAnswer;
              const showCorrect =
                mode === "review" || (mode === "quiz" && submitted);

              let optionClass =
                "border border-cham-gray-100 hover:border-cham-gray-200";

              if (mode === "quiz" && !submitted && isSelected) {
                optionClass = "border-2 border-cham-red bg-cham-red/5";
              } else if (showCorrect && isCorrectOption) {
                optionClass =
                  "border-2 border-emerald-500 bg-emerald-50";
              } else if (
                mode === "quiz" &&
                submitted &&
                isSelected &&
                !isCorrectOption
              ) {
                optionClass = "border-2 border-red-400 bg-red-50";
              }

              return (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (mode === "quiz" && !submitted) {
                      onAnswer(question.id, option);
                    }
                  }}
                  disabled={mode === "review" || submitted}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left text-sm transition-all ${optionClass} ${
                    mode === "quiz" && !submitted
                      ? "cursor-pointer"
                      : "cursor-default"
                  }`}
                >
                  <span className="w-6 h-6 rounded-md bg-cham-gray-50 flex items-center justify-center text-xs font-bold text-cham-gray-400 shrink-0">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span
                    className={`flex-1 ${
                      showCorrect && isCorrectOption
                        ? "font-semibold text-emerald-700"
                        : "text-cham-gray-600"
                    }`}
                  >
                    {option}
                  </span>
                  {showCorrect && isCorrectOption && (
                    <CheckCircle
                      size={16}
                      className="text-emerald-500 shrink-0"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {(mode === "review" || submitted) && question.explanation && (
            <div className="mt-3 ml-11 p-3 rounded-xl bg-blue-50 border border-blue-100">
              <p className="text-xs text-blue-700">
                💡 {question.explanation}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
