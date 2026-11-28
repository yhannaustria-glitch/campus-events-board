export const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

export const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

export function StatusMessage(message, type = "status") {
  return el("p", `status ${type}`, message);
}

// TODO 3.2: build the card.
// Use el("article", "event-card") and append() a <time>, an <h3>,
// a venue <p>, and a description <p>. Use formatDate(date).
export function EventCard(event) {
}
