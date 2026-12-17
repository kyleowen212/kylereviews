// Shared rating color utility
export function getRatingColor(rating) {
  if (rating >= 90) return 'bg-green-100 text-green-900';
  if (rating >= 75) return 'bg-green-50 text-green-800';
  if (rating >= 60) return 'bg-yellow-100 text-yellow-800';
  if (rating >= 40) return 'bg-orange-100 text-orange-800';
  return 'bg-red-100 text-red-800';
}
