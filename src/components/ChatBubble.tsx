import type { MessageSegment, ChatMessage } from '../data/types';

interface Props {
  message: ChatMessage;
  characterName?: string;
}

function SpeechSegment({ text }: { text: string }) {
  return <p className="whitespace-pre-wrap leading-relaxed">{text}</p>;
}

function ActionSegment({ text }: { text: string }) {
  return (
    <p className="whitespace-pre-wrap italic leading-relaxed text-[hsl(28_85%_62%)]">
      {text}
    </p>
  );
}

function ThoughtSegment({ text }: { text: string }) {
  return (
    <p className="whitespace-pre-wrap text-sm leading-relaxed text-white/40 font-light">
      （{text}）
    </p>
  );
}

function renderSegment(seg: MessageSegment, idx: number) {
  const key = `${seg.type}-${idx}`;
  switch (seg.type) {
    case 'action':
      return <ActionSegment key={key} text={seg.text} />;
    case 'thought':
      return <ThoughtSegment key={key} text={seg.text} />;
    case 'speech':
    default:
      return <SpeechSegment key={key} text={seg.text} />;
  }
}

export default function ChatBubble({ message, characterName }: Props) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end gap-3 px-2">
        <div className="max-w-[75%] space-y-1">
          <div className="rounded-2xl rounded-tr-sm px-4 py-3 bg-[hsl(28_85%_62%/0.15)] border border-[hsl(28_85%_62%/0.25)] backdrop-blur-md text-white shadow-lg">
            <div className="space-y-1">
              {message.segments.map((s, i) => renderSegment(s, i))}
            </div>
          </div>
        </div>
        <div className="size-9 shrink-0 rounded-full flex items-center justify-center bg-[hsl(217_18%_18%)] text-white/80 text-xs font-medium border border-white/10">
          我
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start gap-3 px-2">
      <div className="size-9 shrink-0 rounded-full bg-gradient-to-br from-[hsl(28_85%_62%)] to-[hsl(28_85%_62%/0.6)] flex items-center justify-center text-sm font-bold text-[hsl(28_30%_10%)] ring-2 ring-[hsl(28_85%_62%/0.3)] shadow-lg shadow-[hsl(28_85%_62%/0.15)]">
        {(characterName || '?').charAt(0)}
      </div>
      <div className="max-w-[75%] space-y-1">
        {characterName && (
          <div className="text-xs text-white/40 pl-1">{characterName}</div>
        )}
        <div className="rounded-2xl rounded-tl-sm px-4 py-3 bg-[hsl(220_22%_13%/0.6)] border border-white/10 backdrop-blur-md text-white shadow-lg">
          <div className="space-y-1.5">
            {message.segments.map((s, i) => renderSegment(s, i))}
          </div>
        </div>
      </div>
    </div>
  );
}
