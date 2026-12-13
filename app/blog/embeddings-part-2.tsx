import Link from "next/link";
export const intro = (
  <>
    <p>
      This is Part 2.{" "}
      <Link href="/blog/embeddings-part-1">
        How Machines Represent Meaning: From Token IDs to Cosine Similarity
      </Link>{" "}
      covered token IDs, vectorisation, embeddings, dimensions, semantic
      similarity and cosine similarity. Here we look at what happens inside a
      language model, why context changes meaning, where embeddings are used in
      practice, and which common misconceptions to avoid.
    </p>
  </>
);
export const sections = [
  {
    id: "token-embeddings-from-meaningless-ids-to-vectors",
    title: "Token embeddings: from meaningless IDs to vectors",
    body: (
      <>
        <p>
          In Part 1 we saw that a token ID is only a label. Take the sentence
          &quot;I love JavaScript&quot;. A tokenizer splits it into tokens and
          assigns each one an ID, for example [12, 214, 18273]. Those IDs carry
          no meaning.
        </p>
        <p>
          The next step replaces each meaningless ID with a dense numerical
          vector:
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full min-w-[28rem] text-left text-base [&_th]:p-3 [&_td]:p-3 [&_tr+tr]:border-t [&_tr+tr]:border-stone-800">
            <thead className="bg-stone-900">
              <tr>
                <th scope="col">Token</th>
                <th scope="col">Token ID</th>
                <th scope="col">Token embedding (first few values)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>I</td>
                <td>12</td>
                <td>[0.12, -0.32, 0.08, ...]</td>
              </tr>
              <tr>
                <td>love</td>
                <td>214</td>
                <td>[0.41, 0.73, -0.12, ...]</td>
              </tr>
              <tr>
                <td>JavaScript</td>
                <td>18273</td>
                <td>[0.12, 0.43, 0.87, ...]</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          This vector becomes the model&apos;s initial representation of the
          token. It is only a starting point, because the representation may
          change later as the model processes the surrounding context.
        </p>
      </>
    ),
  },
  {
    id: "order-matters-positional-information",
    title: "Order matters: positional information",
    body: (
      <>
        <p>Consider two sentences:</p>
        <ul>
          <li>Dog bites man</li>
          <li>Man bites dog</li>
        </ul>
        <p>
          They contain exactly the same tokens, but they describe very different
          events. Token embeddings alone tell the model which tokens are
          present, but not where each one appears. Models therefore add
          positional information, using techniques that depend on the
          architecture.
        </p>
        <p>
          Put simply, the embedding tells the model which tokens are present,
          and positional information tells it where each token appears. The
          model needs both identity and order.
        </p>
      </>
    ),
  },
  {
    id: "token-embeddings-vs-text-embeddings",
    title: "Token embeddings vs text embeddings",
    body: (
      <>
        <p>
          The word &quot;embedding&quot; is used for two related but different
          things.
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full min-w-[28rem] text-left text-base [&_th]:p-3 [&_td]:p-3 [&_tr+tr]:border-t [&_tr+tr]:border-stone-800">
            <thead className="bg-stone-900">
              <tr>
                <th scope="col"></th>
                <th scope="col">Token embedding</th>
                <th scope="col">Text embedding</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>What it represents</td>
                <td>One token</td>
                <td>A whole sentence, paragraph or document</td>
              </tr>
              <tr>
                <td>Example</td>
                <td>&quot;I love JavaScript&quot; becomes three vectors</td>
                <td>
                  &quot;I love JavaScript&quot; becomes one vector, such as
                  [0.02, 0.31, -1.81, ...]
                </td>
              </tr>
              <tr>
                <td>Main purpose</td>
                <td>Helps a language model process a sequence internally</td>
                <td>
                  Helps applications compare and retrieve larger pieces of
                  content
                </td>
              </tr>
              <tr>
                <td>Typical tasks</td>
                <td>Inside LLM processing</td>
                <td>
                  Search, retrieval, clustering, recommendations,
                  classification, duplicate detection
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Because the term can mean both, a useful habit is to always ask: an
          embedding of what, and for which task?
        </p>
      </>
    ),
  },
  {
    id: "static-vs-contextual-meaning",
    title: "Static vs contextual meaning",
    body: (
      <>
        <p>Look at the word &quot;apple&quot; in two sentences:</p>
        <ul>
          <li>I ate an apple after lunch.</li>
          <li>Apple released a new device.</li>
        </ul>
        <p>
          A simple static embedding system assigns one fixed vector to the word
          &quot;apple&quot;. That single vector has to represent both the fruit
          and the company, which creates a problem. Words can have multiple
          meanings, a property called polysemy, and the right meaning depends on
          context.
        </p>
        <p>
          Modern language models handle this much better with contextual
          representations. The representation of a token changes based on the
          words around it, so the same token can develop different
          representations depending on the sentence it appears in.
        </p>
      </>
    ),
  },
  {
    id: "how-modern-llms-handle-context",
    title: "How modern LLMs handle context",
    body: (
      <>
        <p>
          This process is called contextualisation. Here are some examples where
          context changes the meaning of the same word:
        </p>
        <ul>
          <li>
            I deposited money in the bank. / We sat on the bank of the river.
          </li>
          <li>He hit the ball with a bat. / A bat flew out of the cave.</li>
          <li>
            Java is a programming language. / Java is an island in Indonesia. /
            I ordered Java at a cafe.
          </li>
        </ul>
        <p>
          In a transformer-based language model, the process works like this:
        </p>
        <ol>
          <li>The token first receives an initial token embedding.</li>
          <li>The model processes it together with the surrounding tokens.</li>
          <li>
            Through multiple layers, the representation becomes contextual.
          </li>
        </ol>
        <p>
          This means the representation of &quot;bank&quot; in &quot;I deposited
          money in the bank&quot; can become quite different from its
          representation in &quot;We sat beside the river bank&quot;. The
          initial token may be the same, but after the model processes the
          complete sentence, its internal representation changes according to
          context.
        </p>
      </>
    ),
  },
  {
    id: "bias-in-embeddings",
    title: "Bias in embeddings",
    body: (
      <>
        <p>
          Embeddings learn from human-created data, and human data has a lot of
          flaws. It contains:
        </p>
        <ul>
          <li>Cultural patterns</li>
          <li>Historical inequalities</li>
          <li>Stereotypes</li>
          <li>Representation gaps</li>
          <li>Social biases</li>
        </ul>
        <p>
          As a result, embeddings can also encode undesirable associations. For
          example, some occupations may become more closely associated with one
          gender because of patterns in the training data.
        </p>
        <p>
          Embeddings represent patterns in data, and those are patterns we may
          not want the system to reproduce.
        </p>
      </>
    ),
  },
  {
    id: "embeddings-in-semantic-search",
    title: "Embeddings in semantic search",
    body: (
      <>
        <p>
          Suppose a student searches for &quot;How do I centre a div?&quot; and
          a document contains &quot;Use CSS Flexbox to horizontally and
          vertically align an element.&quot; The query and the document share
          very few exact words, so a purely keyword-based system may struggle.
        </p>
        <p>The two approaches work differently:</p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full min-w-[28rem] text-left text-base [&_th]:p-3 [&_td]:p-3 [&_tr+tr]:border-t [&_tr+tr]:border-stone-800">
            <thead className="bg-stone-900">
              <tr>
                <th scope="col">Traditional keyword search</th>
                <th scope="col">Embedding search</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Matches the exact words in the query against documents</td>
                <td>
                  Converts the user&apos;s query into an embedding (a query
                  vector)
                </td>
              </tr>
              <tr>
                <td>Struggles when query and document share few words</td>
                <td>Converts every document into a document embedding</td>
              </tr>
              <tr>
                <td></td>
                <td>Compares the query vector with the document vectors</td>
              </tr>
              <tr>
                <td></td>
                <td>
                  Returns the documents with the highest semantic similarity
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3 className="mt-6 text-xl font-bold">Hybrid search</h3>
        <p>
          Keyword search is not always bad. What if you have to search for a
          product ID or an error code? Those need exact matches. Hybrid search
          combines both approaches, using keyword matching for exact terms and
          embeddings for meaning.
        </p>
      </>
    ),
  },
  {
    id: "where-else-embeddings-are-used",
    title: "Where else embeddings are used",
    body: (
      <>
        <p>
          Embeddings are a general technique for representing information
          numerically, so they show up in many places:
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full min-w-[28rem] text-left text-base [&_th]:p-3 [&_td]:p-3 [&_tr+tr]:border-t [&_tr+tr]:border-stone-800">
            <thead className="bg-stone-900">
              <tr>
                <th scope="col">Use case</th>
                <th scope="col">What it does</th>
                <th scope="col">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Recommendation</td>
                <td>Suggests items similar to what a user engages with</td>
                <td>YouTube, social media feeds</td>
              </tr>
              <tr>
                <td>Clustering</td>
                <td>Groups similar items without predefined labels</td>
                <td>
                  Thousands of student questions, comments or messages; grouping
                  support tickets; detecting repetition
                </td>
              </tr>
              <tr>
                <td>RAG</td>
                <td>Finds relevant chunks of content for a model to use</td>
                <td>Similarity search over document chunks</td>
              </tr>
              <tr>
                <td>Duplicate detection</td>
                <td>Spots different sentences with the same meaning</td>
                <td>Repeated questions worded differently</td>
              </tr>
              <tr>
                <td>Classification</td>
                <td>Assigns items to categories</td>
                <td>
                  Sorting support messages into building, tech issues, refunds,
                  auth access
                </td>
              </tr>
              <tr>
                <td>Multimodal embeddings</td>
                <td>Puts different media types in one space</td>
                <td>
                  Text-to-image search, image similarity, visual recommendation
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "common-misconceptions",
    title: "Common misconceptions",
    body: (
      <>
        <p>
          The most useful way to check your understanding is to separate what is
          often assumed from what is actually true.
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full min-w-[28rem] text-left text-base [&_th]:p-3 [&_td]:p-3 [&_tr+tr]:border-t [&_tr+tr]:border-stone-800">
            <thead className="bg-stone-900">
              <tr>
                <th scope="col">Misconception</th>
                <th scope="col">Reality</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>An embedding is a dictionary of tokens</td>
                <td>
                  An embedding is a numerical representation capturing learned
                  relationships
                </td>
              </tr>
              <tr>
                <td>Each dimension has one clear human meaning</td>
                <td>Meaning is distributed across many dimensions</td>
              </tr>
              <tr>
                <td>Similar embeddings mean identical meaning</td>
                <td>
                  They may indicate topic similarity, association, opposites,
                  category membership, or shared context
                </td>
              </tr>
              <tr>
                <td>Embedding similarity proves a statement is true</td>
                <td>Similarity measures relatedness, not truth</td>
              </tr>
              <tr>
                <td>One embedding model works equally well for every task</td>
                <td>
                  Performance depends on language, domain, data type, text
                  length, training objective and more
                </td>
              </tr>
              <tr>
                <td>Visual clusters perfectly represent the original space</td>
                <td>
                  Two-dimensional and three-dimensional projections lose
                  information
                </td>
              </tr>
              <tr>
                <td>A larger embedding dimension is always better</td>
                <td>
                  Larger representations create trade-offs in storage, latency,
                  cost and quality
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "the-full-pipeline",
    title: "The full pipeline",
    body: (
      <>
        <p>
          Putting the whole series together, the path from raw text to a
          similarity score looks like this:
        </p>
        <p>
          Text, then Tokens, then Token IDs, then Embeddings, then Semantic
          similarity, then Cosine similarity
        </p>
        <p>
          Each step turns the text into a form that is closer to something a
          computer can compare. The key idea to take away is that an embedding
          is a general technique for representing information numerically, and
          that the numbers capture patterns and relationships rather than
          meaning or truth.
        </p>
      </>
    ),
  },
];
