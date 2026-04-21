import type { FlashcardProps } from "../App";

export default function Flashcard({
  question,
  selectedId,
  setSelectedId,
}: FlashcardProps) {
  function handleSelected(id: number | null): void {
    setSelectedId(id !== selectedId ? id : null);
  }

  return (
    <>
      {question.id !== selectedId ? (
        <div
          className={question.id === selectedId ? "selected" : ""}
          onClick={() => handleSelected(question.id)}
        >
          <p>{question.question}</p>
        </div>
      ) : (
        <div
          className={question.id === selectedId ? "selected" : ""}
          onClick={() => handleSelected(question.id)}
        >
          <p>{question.answer}</p>
        </div>
      )}
    </>
  );
}
