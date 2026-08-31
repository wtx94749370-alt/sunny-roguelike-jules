import React from 'react';
import { GameEvent, EventOption } from '../data/types';
import { GameState, checkOptionAvailability } from '../engine/gameEngine';
import { Sparkles, HelpCircle, Lock, ArrowRight } from 'lucide-react';

interface EventDialogModalProps {
  event: GameEvent;
  state: GameState;
  onSelectOption: (option: EventOption) => void;
}

export const EventDialogModal: React.FC<EventDialogModalProps> = ({
  event,
  state,
  onSelectOption
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-[400px] bg-[#FFF9F2] border-4 border-[#8B5E3C]/30 rounded-3xl p-4 shadow-warm-lg flex flex-col max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">

        {/* Event Header */}
        <div className="flex items-center gap-2 border-b-2 border-[#8B5E3C]/15 pb-2 mb-3">
          <div className="p-2 rounded-2xl bg-amber-100 text-[#8B5E3C]">
            <Sparkles className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#8B5E3C]">{event.title}</h3>
            <span className="text-[10px] text-[#8B5E3C]/60 font-semibold">随机都市事件</span>
          </div>
        </div>

        {/* Event Main Illustration / Description Box */}
        <div className="bg-[#FFF3E0] p-3.5 rounded-2xl border border-[#8B5E3C]/15 mb-4 text-xs text-[#5C382A] leading-relaxed">
          <p>{event.description}</p>
        </div>

        {/* Options List */}
        <div className="flex flex-col gap-2.5 mt-auto">
          <span className="text-[11px] font-bold text-[#8B5E3C]/70 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> 请做出抉择：
          </span>

          {event.options.map((option) => {
            const check = checkOptionAvailability(option, state);

            return (
              <button
                key={option.id}
                disabled={!check.available}
                onClick={() => check.available && onSelectOption(option)}
                className={`w-full p-3 rounded-2xl text-left border-2 transition-all duration-200 flex items-start justify-between gap-2 shadow-sm ${
                  check.available
                    ? 'bg-[#FFE8D6] hover:bg-amber-200/80 border-[#8B5E3C]/30 text-[#5C382A] active:scale-[0.98]'
                    : 'bg-stone-100 border-stone-200 text-stone-400 cursor-not-allowed opacity-75'
                }`}
              >
                <div className="flex flex-col flex-1">
                  <span className="text-xs font-bold leading-snug">{option.text}</span>
                  {!check.available && check.reason && (
                    <span className="text-[10px] text-rose-600 font-semibold flex items-center gap-1 mt-1">
                      <Lock className="w-3 h-3 shrink-0" /> {check.reason}
                    </span>
                  )}
                </div>

                {check.available && (
                  <ArrowRight className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
