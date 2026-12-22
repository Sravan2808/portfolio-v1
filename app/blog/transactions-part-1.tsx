import BlogImage from "@/components/BlogImage";
import Link from "next/link";
import { blogImage } from "@/lib/media";

function Diagram({ name, width, height, caption }: {
  name: string;
  width: number;
  height: number;
  caption: string;
}) {
  return (
    <figure className="mx-auto" style={{ maxWidth: width }}>
      <BlogImage
        src={blogImage("transactions-part-1", `${name}.png`)}
        width={width}
        height={height}
        alt={caption}
        className="h-auto w-full rounded-lg"
        unoptimized
      />
      <figcaption className="mt-2 text-center text-base">{caption}</figcaption>
    </figure>
  );
}

export const intro = (
  <>
    <p>
      You send ₹500 to a friend. Your balance drops from ₹1,000 to ₹500.
      Then the database crashes before your friend gets the money.
      When the app comes back online, where did that ₹500 go?
    </p>
    <Diagram name="transfer" width={766} height={274}
      caption="A sends ₹500 to B. The two balances start at ₹1,000 and ₹5,000." />
    <p>
      If the database saved the debit on its own, the money is missing
      from both accounts. To prevent that, we need both balances to
      change together.
    </p>
  </>
);

export const sections = [
  {
    id: "one-transfer",
    title: "One transfer, two updates",
    body: (
      <>
        <p>
          A <strong>transaction</strong> groups database operations into one
          unit of work. We can read balances, write new ones and check the
          result before deciding whether to keep the changes.
        </p>
        <p>
          Call your account A and your friend’s account B. B starts with
          ₹5,000. Between you, there’s ₹6,000.
          After the transfer, you should have ₹500 and your friend should
          have ₹5,500. The total should still be ₹6,000.
        </p>
        <p>
          What happens inside <code>transfer(A, B, 500)</code>? Here’s
          a first pass at the logic for a positive transfer amount.
        </p>
        <ol>
          <li>Read A’s balance from the database. Call it X.</li>
          <li>
            Compare X with the amount in the application. If X is less
            than ₹500, stop and report insufficient funds. This check
            needs no extra database call.
          </li>
          <li>
            If <code>X &gt;= 500</code>, write X minus ₹500 back to A.
            Exactly ₹500 is enough. It leaves A with ₹0.
          </li>
          <li>Read B’s balance, add ₹500 and write the result back to B.</li>
        </ol>
        <p>
          MySQL starts new connections with <strong>autocommit</strong> on
          by default. That means each successful update outside an explicit
          transaction commits on its own. Running two updates back to back
          still leaves a moment when only the debit has been saved.
          <code> START TRANSACTION</code> marks the beginning of the group.
          A commit or rollback ends it.
        </p>
        <details className="mt-4">
          <summary className="cursor-pointer">See how reads and writes fit together</summary>
          <Diagram name="read-write" width={766} height={274}
            caption="A read brings a value into the calculation. A write stores the result. Here the example starts at 200." />
          <Diagram name="unit" width={374} height={295}
            caption="The two reads and two writes belong to one transfer." />
          <Diagram name="server" width={1038} height={471}
            caption="The application sends each statement through the same connection until the transaction ends." />
        </details>
      </>
    ),
  },
  {
    id: "lost-update",
    title: "What if two people pay B at once?",
    body: (
      <>
        <p>
          A starts with ₹1,000, B with ₹5,000 and C with ₹15,000.
          A sends B ₹500 while C sends B ₹10,000. Assuming both payments
          succeed, B should end up with ₹15,500. Watch what happens if
          each request calculates the new balance in the application.
        </p>
        <ol>
          <li>Both requests read B’s balance as ₹5,000.</li>
          <li>A’s request adds ₹500 and writes ₹5,500.</li>
          <li>C’s request adds ₹10,000 to its earlier copy of ₹5,000 and writes ₹15,000.</li>
        </ol>
        <Diagram name="lost-update" width={824} height={609}
          caption="Follow the two columns down. Both calculations use the same starting balance for B." />
        <p>
          A now has ₹500, B has ₹15,000 and C has ₹5,000. The total fell
          from ₹21,000 to ₹20,500. This is a <strong>lost update</strong>.
          C’s request overwrote A’s payment, even though neither request crashed.
        </p>
        <p>
          In the SQL below we let the database do the arithmetic with
          <code> SET balance = balance + 500</code>. InnoDB locks the row
          while updating it. A second writer waits for the first transaction
          to finish and can then add its amount to the current balance.
          We’ll also put the funds check inside the debit so another withdrawal
          can’t slip between the check and the write.
        </p>
      </>
    ),
  },
  {
    id: "try-a-transfer",
    title: "Autocommit and starting a transaction",
    body: (
      <>
        <p>
          Open a fresh MySQL connection to a practice database. Run
          <code> SELECT @@SESSION.autocommit;</code> and check that it
          returns 1. Set up A (ID 1) and B (ID 2) with balances in whole rupees.
        </p>
        <pre><code>{`CREATE TABLE demo_accounts (
  id INT PRIMARY KEY,
  balance INT NOT NULL CHECK (balance >= 0)
) ENGINE = InnoDB;

INSERT INTO demo_accounts VALUES
  (1, 1000), (2, 5000);`}</code></pre>
        <p>
          Now start the transfer. The condition on the debit checks that
          account 1 has enough money at the moment the database updates it.
        </p>
        <pre><code>{`START TRANSACTION;

UPDATE demo_accounts
SET balance = balance - 500
WHERE id = 1 AND balance >= 500;

SELECT ROW_COUNT() AS debited;`}</code></pre>
        <p>
          Stop here. A result of <strong>1</strong> means the debit worked.
          If you get 0, run <code>ROLLBACK;</code> and stop. A query that
          changes zero rows can still succeed, so blindly crediting your
          friend would create ₹500 out of thin air.
        </p>
        <pre><code>{`SELECT id, balance FROM demo_accounts ORDER BY id;`}</code></pre>
        <p>
          You’ll see ₹500 for A and ₹5,000 for B. The debit is still
          pending. Now you can decide whether to cancel or finish the transfer.
        </p>
      </>
    ),
  },
  {
    id: "rollback-and-commit",
    title: "COMMIT and ROLLBACK",
    body: (
      <>
        <p>
          <strong>ROLLBACK discards pending changes.</strong> Suppose you
          notice the wrong recipient before the credit. Cancel the transfer
          with the following command.
        </p>
        <pre><code>{`ROLLBACK;
SELECT id, balance FROM demo_accounts ORDER BY id;`}</code></pre>
        <p>
          The query now shows the starting amounts. We didn’t need to
          write another update to put the ₹500 back.
        </p>
        <p>
          Next, repeat the block beginning with <code>START TRANSACTION</code>.
          Once the debit returns 1, credit your friend in the same connection.
        </p>
        <pre><code>{`UPDATE demo_accounts
SET balance = balance + 500
WHERE id = 2;

SELECT ROW_COUNT() AS credited;`}</code></pre>
        <p>
          <strong>COMMIT saves the changes together.</strong> Run the next
          block only if both updates changed exactly one row each. If either
          update fails or misses its row, roll back instead.
        </p>
        <pre><code>{`COMMIT;
SELECT id, balance FROM demo_accounts ORDER BY id;`}</code></pre>
        <p>
          You should
          see ₹500 and ₹5,500. Once the transfer commits, a later rollback
          can’t undo it. A refund would be a new transaction.
        </p>
        <details className="mt-4">
          <summary className="cursor-pointer">Try turning autocommit off</summary>
          <p>
            Watch A’s balance change from ₹500 to
            ₹400 and back to ₹500.
          </p>
          <pre><code>{`SET autocommit = 0;
UPDATE demo_accounts SET balance = balance - 100 WHERE id = 1;
SELECT balance FROM demo_accounts WHERE id = 1;
ROLLBACK;
SELECT balance FROM demo_accounts WHERE id = 1;
SET autocommit = 1;`}</code></pre>
          <p>
            With autocommit off, MySQL starts another transaction after
            each commit or rollback. Turning autocommit back on commits any
            pending work, so we rolled back the test debit first.
          </p>
        </details>
      </>
    ),
  },
  {
    id: "acid",
    title: "What ACID guarantees",
    body: (
      <>
        <p>Each letter answers a different question about the same transfer.</p>
        <ul>
          <li>
            <strong>Atomicity.</strong> Can half the transfer survive a crash?
            With both updates in one transaction, either both take effect or
            neither does.
          </li>
          <li>
            <strong>Consistency.</strong> Did we preserve the rules? Our
            check constraint prevents a negative balance. Keeping the total
            at ₹6,000 also depends on our logic. If we debit ₹500 and credit
            ₹400, both rows can pass the constraint while ₹100 goes missing.
          </li>
          <li>
            <strong>Isolation.</strong> When two transfers run at once,
            isolation controls how much each can see of the other’s work.
          </li>
          <li>
            <strong>Durability.</strong> What if the database crashes just
            after it confirms the commit? With durable settings, it can
            recover the committed balances when it restarts.
          </li>
        </ul>
        <details className="mt-4">
          <summary className="cursor-pointer">Do all applications need the same guarantees?</summary>
          <p>
            A new profile photo might take a few minutes to reach every
            service. A live viewer count can tolerate a small delay too.
            If two viewers join at once and both requests write the same
            count, one increment gets lost. A bank can’t accept that error.
          </p>
          <Diagram name="viewers" width={601} height={260}
            caption="Two people join, but the displayed count goes up by only one." />
          <p>
            Saving a change only in memory can make writes faster, but a
            power failure can erase it. A durable transaction log helps
            recover from a crash. Surviving a failed disk or the loss of
            an entire data centre takes additional copies stored elsewhere.
          </p>
        </details>
        <p>
          When deciding where to start and end a transaction, try stopping
          after each write. Would you be happy to leave the data that way
          forever? For our ₹500 debit, the answer is clear. It belongs in
          the same transaction as the credit.
        </p>
        <p>
          What can someone else see while that transfer is in progress? In{" "}
          <Link href="/blog/transactions-part-2">Part 2</Link>, we’ll use two
          booking windows to explore isolation levels and deadlocks.
        </p>
      </>
    ),
  },
];
