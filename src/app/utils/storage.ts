export interface CompletedBrief {
  number: number;
  title: string;
  type: string;
  medium: string;
  date: string;
  response: string;
}

export function hasSeenOnboarding(): boolean {
  return localStorage.getItem('brief_initiated') === 'true';
}

export function setOnboardingComplete(): void {
  localStorage.setItem('brief_initiated', 'true');
}

export function getTodaysBriefData(): { date: string; index: number } | null {
  const storedDate = localStorage.getItem('brief_date');
  const storedIndex = localStorage.getItem('brief_index');

  if (storedDate && storedIndex) {
    return {
      date: storedDate,
      index: parseInt(storedIndex, 10),
    };
  }
  return null;
}

export function setTodaysBriefData(date: string, index: number): void {
  localStorage.setItem('brief_date', date);
  localStorage.setItem('brief_index', index.toString());
}

export function getCompletedBriefs(): CompletedBrief[] {
  const stored = localStorage.getItem('completed_briefs');
  return stored ? JSON.parse(stored) : [];
}

export function addCompletedBrief(brief: CompletedBrief): void {
  const briefs = getCompletedBriefs();
  briefs.push(brief);
  localStorage.setItem('completed_briefs', JSON.stringify(briefs));
}

export function hasCompletedTodaysBrief(): boolean {
  const today = new Date().toDateString();
  const briefs = getCompletedBriefs();
  return briefs.some(brief => brief.date === today);
}

export function getBriefNumber(): number {
  return getCompletedBriefs().length + 1;
}

export function setLastCompletionTime(): void {
  localStorage.setItem('last_completion_time', Date.now().toString());
}

export function isReadyForNewBrief(): boolean {
  const stored = localStorage.getItem('last_completion_time');
  if (!stored) return true;
  const twelveHours = 12 * 60 * 60 * 1000;
  return Date.now() - parseInt(stored, 10) >= twelveHours;
}

export function setTodaysFood(index: number): void {
  localStorage.setItem('todays_food_index', index.toString());
}

export function getTodaysFood(): number {
  const stored = localStorage.getItem('todays_food_index');
  return stored !== null ? parseInt(stored, 10) : 0;
}
