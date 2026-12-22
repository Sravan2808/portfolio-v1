export const articles = [
  {
    slug: "nodemailer",
    title: "How to Send Emails in Node.js Using Nodemailer",
    publishedDate: "March 15, 2026",
    arr: ["Node.js", "React", "JavaScript"],
    minutes: 4,
    description:
      "Set up Gmail OAuth2, generate a refresh token and send a test email from Node.js with Nodemailer.",
  },
  {
    slug: "jwt-logout-redis",
    title: "How I Solved JWT Logout Security Using Redis Token Blacklisting",
    publishedDate: "March 25, 2026",
    arr: ["Node.js", "Redis", "Jwt", "Backend Development"],
    minutes: 3,
    description:
      "How a Redis blacklist lets an application reject a JWT after logout, even before the token expires.",
  },
  {
    slug: "embeddings-part-1",
    title: "Embeddings Part 1 – From Token IDs to Cosine Similarity",
    publishedDate: "December 13, 2026",
    arr: ["AI", "Machine Learning", "Embeddings", "NLP"],
    minutes: 7,
    description:
      "How machines represent meaning, from assigning tokens a number to comparing the directions of learned vectors.",
  },
  {
    slug: "embeddings-part-2",
    title: "Embeddings Part 2 – Token Embeddings, Context and Applications",
    publishedDate: "December 13, 2026",
    arr: ["AI", "Machine Learning", "Embeddings", "NLP"],
    minutes: 6,
    description:
      "How context changes a token’s meaning and how embeddings power semantic search and recommendations.",
  },
  {
    slug: "transactions-part-1",
    title: "SQL Transactions Part 1 – ACID, COMMIT and ROLLBACK",
    publishedDate: "December 18, 2026",
    arr: ["SQL", "Database"],
    minutes: 5,
    description:
      "Follow a ₹500 transfer in MySQL to see how transactions work, what ACID protects and when to commit or roll back.",
  },
  {
    slug: "transactions-part-2",
    title: "SQL Transactions Part 2 – Isolation Levels and Deadlocks",
    publishedDate: "December 23, 2026",
    arr: ["SQL", "Database"],
    minutes: 7,
    description:
      "Try booking the same seat in two MySQL sessions. Compare all four isolation levels, spot dirty and phantom reads, and see how to recover from a deadlock.",
  },
] as const;

export const newestArticles = [...articles]
  .reverse() // Show the latest addition first when publication dates match.
  .sort((a, b) => Date.parse(b.publishedDate) - Date.parse(a.publishedDate));
