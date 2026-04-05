export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export function openConsultationPopup() {
  if (typeof document !== 'undefined') {
    document.dispatchEvent(new Event('openConsultation'));
  }
}
