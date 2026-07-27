export const getCountryFlag = (countryName) => {
  if (!countryName) return '🌐';
  const name = countryName.toLowerCase().trim();
  if (name.includes('usa') || name.includes('united states')) return '🇺🇸';
  if (name.includes('canada')) return '🇨🇦';
  if (name.includes('uk') || name.includes('united kingdom')) return '🇬🇧';
  if (name.includes('germany')) return '🇩🇪';
  if (name.includes('france')) return '🇫🇷';
  if (name.includes('italy')) return '🇮🇹';
  if (name.includes('spain')) return '🇪🇸';
  if (name.includes('nepal')) return '🇳🇵';
  if (name.includes('india')) return '🇮🇳';
  if (name.includes('japan')) return '🇯🇵';
  if (name.includes('china')) return '🇨🇳';
  if (name.includes('switzerland')) return '🇨🇭';
  if (name.includes('sweden')) return '🇸🇪';
  if (name.includes('norway')) return '🇳🇴';
  if (name.includes('denmark')) return '🇩🇰';
  if (name.includes('australia')) return '🇦🇺';
  if (name.includes('brazil')) return '🇧🇷';
  if (name.includes('singapore')) return '🇸🇬';
  if (name.includes('uae') || name.includes('emirates')) return '🇦🇪';
  return '🌐';
};

export const getStatusBadgeColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'verified':
      return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
    case 'contacted':
      return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
    case 'failed':
      return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
    case 'new':
    default:
      return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
  }
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};
