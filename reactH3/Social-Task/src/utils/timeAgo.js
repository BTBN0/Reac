export function timeAgo(timestamp) {
  const now = new Date();
  const postDate = new Date(timestamp);
  const diff = Math.floor((now - postDate) / 1000); // секунд

  if (diff < 60) return `${diff} seconds ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  return `${Math.floor(diff / 86400)} days ago`;
}
