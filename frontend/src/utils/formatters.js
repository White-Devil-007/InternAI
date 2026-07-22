export const formatScoreColor = (score) => {
  if (score >= 85) return 'badge-emerald';
  if (score >= 70) return 'badge-indigo';
  return 'badge-amber';
};

export const truncateText = (text, maxLength = 120) => {
  if (!text) return '';
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
};
