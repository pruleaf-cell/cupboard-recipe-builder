import { PantryInput } from '@/components/PantryInput';
import { PreferencesPanel } from '@/components/PreferencesPanel';
import { ResultsList } from '@/components/ResultsList';

export default function Home() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <PantryInput />
      <PreferencesPanel />
      <ResultsList />
    </div>
  );
}
