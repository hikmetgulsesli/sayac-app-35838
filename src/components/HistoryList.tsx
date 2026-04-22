import type { CounterHistoryItem } from '@/types';
import HistoryItem from './HistoryItem';

interface HistoryListProps {
  history: CounterHistoryItem[];
  emptyMessage?: string;
  emptySubMessage?: string;
}

export default function HistoryList({ 
  history, 
  emptyMessage = 'Henüz işlem yapılmadı',
  emptySubMessage = 'Sayaç üzerinde işlem yaptığınızda burada görünecek'
}: HistoryListProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-[#6c778c] dark:text-[#929db4]">
        <span className="material-symbols-outlined text-6xl mb-4">history_toggle_off</span>
        <p className="text-lg font-body">{emptyMessage}</p>
        <p className="text-sm mt-2">{emptySubMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {history.map((item) => (
        <HistoryItem key={item.id} item={item} />
      ))}
    </div>
  );
}
