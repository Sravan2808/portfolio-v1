import { blogImage } from "@/lib/media";
import BlogImage from "@/components/BlogImage";
export const intro = (
  <>
    <p>
      When building authentication systems using JWT, one common problem arises:
    </p>
    <blockquote>
      <em>❓ </em>How do you invalidate a token after logout?
    </blockquote>
    <p>
      Unlike session-based authentication, JWTs are <strong>stateless</strong>.
      Once issued, they remain valid until expiry — even if the user logs out.
    </p>
    <p>That’s a serious security issue.</p>
    <p>
      In this blog, I’ll explain how I solved this using{" "}
      <strong>Redis Token Blacklisting</strong> and why it’s crucial for
      scalable systems.
    </p>
  </>
);
export const sections = [
  {
    id: "the-problem",
    title: "🧠 The Problem",
    body: (
      <>
        <p>When a user logs out:</p>
        <ul>
          <li>The token is removed from the client (cookies/localStorage)</li>
          <li>But the token is still valid on the server</li>
        </ul>
        <p>
          👉 If someone steals that token, they can still access protected APIs.
        </p>
      </>
    ),
  },
  {
    id: "traditional-approach-mongodb",
    title: "❌ Traditional Approach (MongoDB)",
    body: (
      <>
        <figure>
          <BlogImage
            src={blogImage("jwt-logout-redis", "1.png")}
            alt="Authentication middleware architecture"
            width={1024}
            height={683}
            unoptimized
          />
        </figure>
        <figure>
          <BlogImage
            src={blogImage("jwt-logout-redis", "2.png")}
            alt="Latency and response time"
            width={1024}
            height={576}
            unoptimized
          />
        </figure>
        <p>You might think:</p>
        <blockquote>
          <em>“Let’s store blacklisted tokens in MongoDB”</em>
        </blockquote>
        <p>But here’s the issue:</p>
        <ul>
          <li>Every API request goes through authUser middleware</li>
          <li>Middleware checks token → queries MongoDB</li>
          <li>
            This adds <strong>database read load on every request</strong>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "throughput-problem",
    title: "📊 Throughput Problem",
    body: (
      <>
        <p>Let’s compare:</p>
      </>
    ),
  },
  {
    id: "mongodb-throughput",
    title: "MongoDB Throughput",
    body: (
      <>
        <ul>
          <li>
            Reads: <strong>20K — 50K ops/sec</strong>
          </li>
          <li>
            Writes: <strong>5K — 20K ops/sec</strong>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "redis-throughput",
    title: "Redis Throughput",
    body: (
      <>
        <ul>
          <li>
            🚀 <strong>100K — 1M ops/sec</strong>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "why-redis-is-so-fast",
    title: "⚡ Why Redis is So Fast?",
    body: (
      <>
        <ul>
          <li>
            Stores data in <strong>RAM (memory)</strong>
          </li>
          <li>
            Uses <strong>single-threaded event loop</strong>
          </li>
          <li>No disk I/O for normal operations</li>
          <li>Extremely lightweight</li>
        </ul>
        <p>
          👉 Result: <strong>Insane performance</strong>
        </p>
      </>
    ),
  },
  {
    id: "real-world-scale-instagram-example",
    title: "🌍 Real-World Scale (Instagram Example)",
    body: (
      <>
        <ul>
          <li>
            Peak RPS: <strong>1M+ requests/sec</strong>
          </li>
          <li>
            Average: <strong>200K — 500K requests/sec</strong>
          </li>
        </ul>
        <p>Now imagine:</p>
        <ul>
          <li>Every request hits MongoDB for token validation ❌</li>
        </ul>
        <p>
          👉 Your database will <strong>collapse under load</strong>
        </p>
      </>
    ),
  },
  {
    id: "solution-redis-token-blacklist",
    title: "✅ Solution: Redis Token Blacklist",
    body: (
      <>
        <figure>
          <BlogImage
            src={blogImage("jwt-logout-redis", "3.png")}
            alt="JWT revocation flow with Redis"
            width={768}
            height={904}
            unoptimized
          />
        </figure>
        <figure>
          <BlogImage
            src={blogImage("jwt-logout-redis", "4.png")}
            alt="JWT access and revocation stages"
            width={1024}
            height={671}
            unoptimized
          />
        </figure>
      </>
    ),
  },
  {
    id: "what-we-do",
    title: "What we do:",
    body: (
      <>
        <ul>
          <li>On logout → store token in Redis</li>
          <li>On every request → check Redis instead of MongoDB</li>
        </ul>
        <p>👉 This removes load from the primary database</p>
      </>
    ),
  },
  { id: "implementation", title: "🔧 Implementation", body: null },
  {
    id: "1-install-redis-client",
    title: "1️⃣ Install Redis Client",
    body: (
      <>
        <pre>
          <code>{"npm install ioredis"}</code>
        </pre>
      </>
    ),
  },
  {
    id: "2-redis-configuration",
    title: "2️⃣ Redis Configuration",
    body: (
      <>
        <pre>
          <code>
            {
              'const Redis = require("ioredis").default;\n\nconst redis = new Redis({\n  host: process.env.REDIS_HOST,\n  port: process.env.REDIS_PORT,\n  password: process.env.REDIS_PASSWORD,\n});\n\nredis.on("connect", () => {\n  console.log("Connected to Redis");\n});\n\nredis.on("error", (err) => {\n  console.log(err);\n});\n\nmodule.exports = redis;'
            }
          </code>
        </pre>
      </>
    ),
  },
  {
    id: "3-logout-add-token-to-blacklist",
    title: "3️⃣ Logout → Add Token to Blacklist",
    body: (
      <>
        <figure>
          <BlogImage
            src={blogImage("jwt-logout-redis", "5.png")}
            alt="Authenticated request before logout"
            width={1024}
            height={340}
            unoptimized
          />
        </figure>
        <figure>
          <BlogImage
            src={blogImage("jwt-logout-redis", "3.png")}
            alt="JWT revocation flow with Redis"
            width={768}
            height={904}
            unoptimized
          />
        </figure>
        <figure>
          <BlogImage
            src={blogImage("jwt-logout-redis", "7.png")}
            alt="Logout request"
            width={1024}
            height={347}
            unoptimized
          />
        </figure>
        <pre>
          <code>
            {
              'async function logoutUser(req, res) {\n  const token = req.cookies.token;\n\n  res.clearCookie("token");\n\n  await redis.set(token, Date.now().toString(), "EX", 60 * 60);\n\n  res.status(200).json({\n    message: "User logged out successfully",\n  });\n}'
            }
          </code>
        </pre>
        <p>👉 Here:</p>
        <ul>
          <li>Token is stored in Redis</li>
          <li>Expiry = 1 hour (same as JWT expiry)</li>
        </ul>
      </>
    ),
  },
  {
    id: "4-middleware-check",
    title: "4️⃣ Middleware Check",
    body: (
      <>
        <figure>
          <BlogImage
            src={blogImage("jwt-logout-redis", "8.png")}
            alt="Middleware before and after adding Redis"
            width={746}
            height={639}
            unoptimized
          />
        </figure>
        <pre>
          <code>
            {
              'const isTokenBlacklisted = await redis.get(token);\n\nif (isTokenBlacklisted) {\n  return res.status(401).json({\n    message: "Invalid token",\n  });\n}'
            }
          </code>
        </pre>
      </>
    ),
  },
  {
    id: "testing",
    title: "🧪 Testing",
    body: (
      <>
        <ul>
          <li>Login → get token</li>
          <li>Logout → token stored in Redis</li>
          <li>Try accessing protected route ❌</li>
        </ul>
        <p>👉 You’ll get:</p>
        <pre>
          <code>{'{\n  "message": "Invalid token"\n}'}</code>
        </pre>
      </>
    ),
  },
  {
    id: "redis-setup-quick-steps",
    title: "🛠 Redis Setup (Quick Steps)",
    body: (
      <>
        <ol>
          <li>Go to Redis website</li>
          <li>Create free database (30MB free tier)</li>
          <li>Choose nearest region (e.g., Mumbai)</li>
          <li>Copy:</li>
        </ol>
        <ul>
          <li>Host</li>
          <li>Port</li>
          <li>Password</li>
        </ul>
      </>
    ),
  },
  {
    id: "env",
    title: ".env",
    body: (
      <>
        <pre>
          <code>
            {
              "REDIS_HOST=your_host\nREDIS_PORT=your_port\nREDIS_PASSWORD=your_password"
            }
          </code>
        </pre>
      </>
    ),
  },
  {
    id: "key-benefits",
    title: "🎯 Key Benefits",
    body: (
      <>
        <p>
          ✅ No database overload
          <br /> ✅ Ultra-fast token validation
          <br /> ✅ Scalable for high RPS systems
          <br /> ✅ Secure logout mechanism
        </p>
      </>
    ),
  },
  {
    id: "what-i-learned",
    title: "🧠 What I Learned",
    body: (
      <>
        <ul>
          <li>JWT alone is not enough for logout security</li>
          <li>
            Redis is perfect for <strong>high-speed read operations</strong>
          </li>
          <li>Middleware design directly impacts scalability</li>
          <li>
            Always think in terms of <strong>RPS (Requests Per Second)</strong>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "conclusion",
    title: "🚀 Conclusion",
    body: (
      <>
        <p>If you’re building a real-world scalable application:</p>
        <blockquote>
          <em>🔥 </em>
          <strong>
            <em>Never rely on database checks for every request</em>
          </strong>
        </blockquote>
        <p>Instead:</p>
        <ul>
          <li>
            Use <strong>Redis for caching &amp; blacklisting</strong>
          </li>
          <li>Keep your primary database clean and efficient</li>
        </ul>
      </>
    ),
  },
];
