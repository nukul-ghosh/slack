import React from 'react';

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
  onClose: () => void;
}

const COMMON_EMOJIS = [
  '👍', '❤️', '😂', '😊', '😎', '🎉', '🔥', '✨',
  '👏', '🙌', '💯', '✅', '❌', '🤔', '😢', '😡',
  '👀', '💪', '🙏', '🎯', '💡', '🚀', '⭐', '💚',
];

export const EmojiPicker: React.FC<EmojiPickerProps> = ({ onEmojiSelect, onClose }) => {
  return (
    <div className="relative">
      <div className="absolute bottom-full left-0 mb-2 bg-white border border-gray-300 rounded-lg shadow-lg p-4 w-80 z-50">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-semibold text-slack-text">Pick an emoji</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-8 gap-2">
          {COMMON_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => onEmojiSelect(emoji)}
              className="text-2xl hover:bg-gray-100 rounded p-2 transition-colors"
              title={emoji}
            >
              {emoji}
            </button>
          ))}
        </div>

        <div className="mt-3 text-xs text-gray-500 text-center">
          Click an emoji to add it as a reaction
        </div>
      </div>
    </div>
  );
};
