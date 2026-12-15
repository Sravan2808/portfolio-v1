import { blogImage } from "@/lib/media";
import Link from "next/link";
import BlogImage from "@/components/BlogImage";
export const intro = (
  <>
    <p>
      Computers do not understand words the way people do. They work with
      numbers, so every piece of text has to be turned into numbers before a
      machine can do anything with it. This post walks through how that happens,
      from simple labels to the cosine similarity that lets systems compare
      meaning.
    </p>
  </>
);
export const sections = [
  {
    id: "numbers-that-mean-nothing",
    title: "Numbers that mean nothing",
    body: (
      <>
        <p>Suppose a system assigns each word a number:</p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full text-left text-base [&_th]:p-3 [&_td]:p-3 [&_tr+tr]:border-t [&_tr+tr]:border-stone-800">
            <thead className="bg-stone-900">
              <tr>
                <th scope="col">Token</th>
                <th scope="col">Token ID</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Dog</td>
                <td>8123</td>
              </tr>
              <tr>
                <td>Mango</td>
                <td>612</td>
              </tr>
              <tr>
                <td>Cat</td>
                <td>123</td>
              </tr>
              <tr>
                <td>Grapes</td>
                <td>8521</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Do these numbers make any sense? Not really. Dog is not
          &quot;bigger&quot; than Mango because 8123 is larger than 612, and Cat
          is not somehow close to Dog because the numbers are near each other.
          Token IDs are only labels, like a student&apos;s roll number. Roll
          number 22 is not &quot;more&quot; than roll number 20. It is just a
          unique tag that points to one student.
        </p>
        <p>
          So a token ID tells the system which token it is looking at, but
          nothing about what the token means. To capture meaning, we need
          something richer.
        </p>
      </>
    ),
  },
  {
    id: "vectorisation-turning-information-into-numbers",
    title: "Vectorisation: turning information into numbers",
    body: (
      <>
        <p>
          Vectorisation is the process of converting information into numerical
          vectors. A vector is simply an ordered list of numbers, such as [2, 5]
          or [0.12, -3.5, 4.20, 1.24, -6.81]. Text, images, users, and products
          can all be turned into vectors.
        </p>
        <p>
          The key point is that a vector is a form that computers can do
          mathematics on. Once information is in that form, we can add,
          subtract, measure distances, and compare angles.
        </p>
        <p>
          Here is a simple example. Rank fruits on three properties: sweetness,
          size, and crunchiness.
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full text-left text-base [&_th]:p-3 [&_td]:p-3 [&_tr+tr]:border-t [&_tr+tr]:border-stone-800">
            <thead className="bg-stone-900">
              <tr>
                <th scope="col">Fruit</th>
                <th scope="col">Sweetness</th>
                <th scope="col">Size</th>
                <th scope="col">Crunchiness</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Apple</td>
                <td>0.7</td>
                <td>0.4</td>
                <td>0.3</td>
              </tr>
              <tr>
                <td>Banana</td>
                <td>0.8</td>
                <td>0.6</td>
                <td>0.2</td>
              </tr>
              <tr>
                <td>Carrot</td>
                <td>0.2</td>
                <td>0.5</td>
                <td>0.9</td>
              </tr>
              <tr>
                <td>Watermelon</td>
                <td>0.6</td>
                <td>0.9</td>
                <td>0.5</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Each position in the list is a dimension. Here we have three
          dimensions, which we designed by hand. Modern embedding models use
          thousands of dimensions, and those dimensions are learned from data
          rather than chosen by people.
        </p>
        <p>The pipeline from raw text to a similarity score looks like this:</p>
        <p>Tokens, then Token IDs, then Embeddings, then Cosine similarity</p>
        <p>
          Each step turns the text into a form that is closer to something a
          computer can compare.
        </p>
      </>
    ),
  },
  {
    id: "embeddings-learned-numerical-representations",
    title: "Embeddings: learned numerical representations",
    body: (
      <>
        <p>
          An embedding is a learned numerical representation of an item that
          captures useful relationships with other items. Here are some example
          embeddings:
        </p>
        <ul>
          <li>King: [0.81, 0.32, -0.52, 0.17]</li>
          <li>Queen: [0.79, 0.36, -0.48, 0.22]</li>
          <li>Banana: [-0.24, 0.91, 0.11, -0.63]</li>
        </ul>
        <p>
          The first two vectors are close to each other, and the third is far
          from both. Nobody typed those values in. During training, the system
          observes how tokens are used across an enormous amount of text. Words
          that appear in similar linguistic environments gradually develop
          numerical relationships that reflect that similarity.
        </p>
        <p>
          It is important to be precise here. An embedding is not the meaning of
          a word. It is a numerical representation that captures useful patterns
          about that word.
        </p>
      </>
    ),
  },
  {
    id: "embeddings-as-coordinates",
    title: "Embeddings as coordinates",
    body: (
      <>
        <p>
          It helps to picture embeddings as points in space. Let&apos;s try a
          small fictional two-dimensional map, where each word gets an x and y
          coordinate:
        </p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full text-left text-base [&_th]:p-3 [&_td]:p-3 [&_tr+tr]:border-t [&_tr+tr]:border-stone-800">
            <thead className="bg-stone-900">
              <tr>
                <th scope="col">Word</th>
                <th scope="col">x</th>
                <th scope="col">y</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>King</td>
                <td>8</td>
                <td>7</td>
              </tr>
              <tr>
                <td>Queen</td>
                <td>7.5</td>
                <td>7.2</td>
              </tr>
              <tr>
                <td>Man</td>
                <td>7</td>
                <td>4</td>
              </tr>
              <tr>
                <td>Woman</td>
                <td>6.5</td>
                <td>4.2</td>
              </tr>
              <tr>
                <td>Apple</td>
                <td>1</td>
                <td>2</td>
              </tr>
              <tr>
                <td>Banana</td>
                <td>1.5</td>
                <td>2.3</td>
              </tr>
              <tr>
                <td>JavaScript</td>
                <td>4</td>
                <td>8</td>
              </tr>
              <tr>
                <td>Python</td>
                <td>4.5</td>
                <td>7.8</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure>
          <BlogImage
            src={blogImage("embeddings-part-1", "gemini-svg_(1).svg")}
            alt="Word clusters plotted on a two-dimensional map"
            width={680}
            height={460}
            unoptimized
          />
        </figure>
        <p>
          When we plot these points, they form neighbourhoods. Royalty words sit
          together at the top right, people sit in the middle, fruits sit at the
          bottom left, and programming languages sit near the top centre. Nobody
          programmed these groups by hand. They emerge from usage patterns in
          data. When a system repeatedly sees sentences like &quot;The king
          ruled the kingdom&quot; and &quot;Apples and bananas are fruits,&quot;
          the numbers adjust until related words end up close together. That
          adjustment is what people call fine-tuning, and it is why the saying
          &quot;it all depends on data&quot; holds so well.
        </p>
        <p>
          Notice that the axes have no fixed human meaning. The x and y
          directions are simply what training produced. The position of a word
          only makes sense relative to the other words.
        </p>
      </>
    ),
  },
  {
    id: "dimensions-more-is-not-automatically-smarter",
    title: "Dimensions: more is not automatically smarter",
    body: (
      <>
        <p>
          Our map has two dimensions, but real models use hundreds or thousands.
          A model-specific embedding might contain hundreds or thousands of
          values for a single item, and the more dimensions we use, the more
          complex the patterns we can capture.
        </p>
        <p>
          Think about describing a person. If you use only height and weight,
          you get a two-dimensional representation, and it is clearly not enough
          to describe a person meaningfully. You might add age, profession,
          location, skills, interests, experience, and languages. As you add
          dimensions, the representation becomes richer.
        </p>
        <figure>
          <BlogImage
            src={blogImage("embeddings-part-1", "Embedding.png")}
            alt="Embedding dimensions"
            width={680}
            height={460}
            unoptimized
          />
        </figure>
        <p>
          But more dimensions are not free. Higher-dimensional embeddings
          require more storage and computation, so they come with trade-offs. A
          larger representation is not always better, and the right size depends
          on the task.
        </p>
      </>
    ),
  },
  {
    id: "semantic-similarity-comparing-meaning-not-words",
    title: "Semantic similarity: comparing meaning, not words",
    body: (
      <>
        <p>
          Semantic similarity measures how close two pieces of text are in
          meaning. Consider these two queries:
        </p>
        <ul>
          <li>&quot;How do I centre a div?&quot;</li>
          <li>
            &quot;How can I align an HTML element in the middle of its
            parent?&quot;
          </li>
        </ul>
        <p>
          They share very few exact words, so a purely keyword-based system may
          struggle to see that they are asking the same thing. An
          embedding-based system represents both queries as vectors and can
          discover that they are close in meaning.
        </p>
        <p>The same holds for these pairs:</p>
        <ul>
          <li>
            &quot;How can I reset my password?&quot; and &quot;I forgot my
            password. How do I create a new one?&quot;
          </li>
          <li>
            &quot;The application crashes after login.&quot; and &quot;The
            software closes immediately when I sign in.&quot;
          </li>
        </ul>
        <p>
          Meaning can also diverge even when the words overlap. &quot;How do I
          learn Java?&quot; and &quot;How do I make Java coffee?&quot; share the
          word &quot;Java,&quot; but the meanings are completely different.
          Embeddings let a system compare broader meaning rather than only
          matching identical words.
        </p>
      </>
    ),
  },
  {
    id: "cosine-similarity-comparing-direction",
    title: "Cosine similarity: comparing direction",
    body: (
      <>
        <p>
          Once we have vectors, we need a way to measure how similar they are.
          Cosine similarity compares the angle between two vectors. It focuses
          on direction more than on absolute length.
        </p>
        <p>Consider three cases:</p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-stone-700">
          <table className="w-full text-left text-base [&_th]:p-3 [&_td]:p-3 [&_tr+tr]:border-t [&_tr+tr]:border-stone-800">
            <thead className="bg-stone-900">
              <tr>
                <th scope="col">Angle between vectors</th>
                <th scope="col">Cosine</th>
                <th scope="col">Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Close to 0 degrees</td>
                <td>Close to 1</td>
                <td>Similar vectors</td>
              </tr>
              <tr>
                <td>Close to 90 degrees</td>
                <td>Close to 0</td>
                <td>Orthogonal, unrelated</td>
              </tr>
              <tr>
                <td>Close to 180 degrees</td>
                <td>Close to -1</td>
                <td>Opposite vectors</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure>
          <BlogImage
            src={blogImage("embeddings-part-1", "cosine.png")}
            alt="Cosine similarity at different angles"
            width={680}
            height={460}
            unoptimized
          />
        </figure>
        <p>
          If two vectors point in a similar direction, the concepts they
          represent may be similar. If they point in unrelated directions, the
          concepts are probably less similar.
        </p>
        <p>
          Mathematically, cosine similarity is the dot product of two vectors
          divided by the product of their magnitudes:
        </p>
        <p className="text-center font-medium">
          Similarity(A, B) = cos θ ={" "}
          <span className="inline-flex flex-col align-middle">
            <span className="border-b">A · B</span>
            <span>‖A‖ × ‖B‖</span>
          </span>
        </p>
        <p>
          Here θ is the angle between the vectors, A · B is their dot product,
          and ‖A‖ is the L2 norm (the length) of vector A, calculated as the
          square root of the sum of its squared components. The result ranges
          from -1 to +1. Smaller angles produce larger cosine values, which
          means greater similarity.
        </p>
        <p>
          Why divide by the magnitudes? Because we care about direction, not
          length. Take &quot;Reset password&quot; and &quot;I no longer remember
          my password and want to create a new one.&quot; They have very
          different lengths, but their semantic direction can still be similar.
          Vector B might be much longer than vector A and still point the same
          way, so their cosine similarity is very high. A vector C pointing in a
          different direction will have lower similarity with A, regardless of
          its length.
        </p>
        <p>
          This is useful because two pieces of text can contain different
          amounts of detail and still express the same general intent.
        </p>
      </>
    ),
  },
  {
    id: "what-cosine-similarity-cannot-do",
    title: "What cosine similarity cannot do",
    body: (
      <>
        <p>
          Cosine similarity measures relatedness. It does not understand truth.
          Two false statements can be semantically similar, and so can two
          harmful instructions. Two texts can also be close in topic while
          disagreeing completely. For example, &quot;JavaScript is the best
          language&quot; and &quot;JavaScript is the worst language&quot; may
          have relatively similar embeddings, because both discuss opinions
          about JavaScript.
        </p>
        <p>
          Embeddings capture relationships. They do not independently verify
          facts, intent, quality, or safety. A high similarity score tells you
          that two pieces of text are about related things, and nothing more.
        </p>
      </>
    ),
  },
  {
    id: "where-to-look-next",
    title: "Where to look next",
    body: (
      <>
        <p>
          If you want to see what embeddings look like in practice, the
          TensorFlow Embedding Projector at{" "}
          <a href="https://projector.tensorflow.org">
            projector.tensorflow.org
          </a>{" "}
          lets you explore the dimensions of real embeddings and see how words
          cluster in space. It is a good next step after building the intuition
          from this post.
        </p>
        <hr className="mt-6 border-stone-700" />
        <p>
          Continue reading:{" "}
          <Link href="/blog/embeddings-part-2">
            How Machines Represent Meaning (Part 2): Token Embeddings, Context
            and Applications
          </Link>
        </p>
      </>
    ),
  },
];
