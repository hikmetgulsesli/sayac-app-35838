import type { CounterHistoryItem } from '@/types';
import { formatTimestamp } from '@/utils/time';

interface HistoryItemProps {
  item: CounterHistoryItem;
}

export default function HistoryItem({ item }: HistoryItemProps) {
  const getActionIcon = () => {
    switch (item.action) {
      case 'increment':
        return { icon: 'arrow_upward', color: 'text-[#4647d3]' };
      case 'decrement':
        return { icon: 'arrow_downward', color: 'text-[#6a37d4]' };
      case 'reset':
        return { icon: 'refresh', color: 'text-[#b41340]' };
      default:
        return { icon: 'help', color: 'text-[#6c778c]' };
    }
  };

  const getActionLabel = () => {
    switch (item.action) {
      case 'increment':
        return 'Arttırma';
      case 'decrement':
        return 'Azaltma';
      case 'reset':
        return 'Sıfırlama';
      default:
        return 'Bilinmeyen İşlem';
    }
  };

  const { icon, color } = getActionIcon();

  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-[#ecf1ff] dark:bg-[#0a1525] border border-[#a2adc4]/20 dark:border-[#515c70]/20">
      <div className="flex items-center gap-3">
        <span className={`material-symbols-outlined ${color}`}>
          {icon}
        </span>
        <div>
          <p className="text-sm font-medium text-[#242f41] dark:text-[#f4f6ff]">
            {getActionLabel()}
          </p>
          <p className="text-xs text-[#6c778c] dark:text-[#929db4]">
            {formatTimestamp(item.timestamp)}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm text-[#6c778c] dark:text-[#929db4]">
          {item.previousValue} → {item.currentValue}
        </p>
      </div>
    </div>
  );
}
