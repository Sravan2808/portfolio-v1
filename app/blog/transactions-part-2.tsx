import Link from "next/link";
import BlogImage from "@/components/BlogImage";
import { blogImage } from "@/lib/media";
import IsolationDemo from "./IsolationDemo";

export const intro = (
  <>
    <p>
      You and a friend open the same cinema’s booking page. Both screens show
      seat A1 in green. You tap Book. Before you get a confirmation, your
      friend refreshes the page. What colour should A1 be?
    </p>
    <p>
      In <Link href="/blog/transactions-part-1">Part 1</Link>, we used a ₹500
      transfer to see why a debit and a credit belong together. Now we’re
      looking at the same problem from the other side of the counter.
      What can a second transaction see while the first one is still working?
    </p>
    <p>
      That’s the <strong>I in ACID</strong>. An isolation level controls
      which changes a transaction can observe and when it may need to wait.
      Let’s try all four levels in MySQL using InnoDB.
    </p>
  </>
);

export const sections = [
  {
    id: "two-sessions",
    title: "One seat, two sessions",
    body: (
      <>
        <p>
          Open two separate connections to the same practice database. Call
          them A and B. Two tabs can share a connection, so run this in both
          and check that the connection IDs differ.
        </p>
        <pre><code>{`SELECT CONNECTION_ID(), @@session.transaction_isolation;`}</code></pre>
        <p>
          In A, create a small seating chart for one show. An empty
          <code> booked_by </code>value means the seat is free.
        </p>
        <pre><code>{`CREATE TABLE demo_seats (
  seat CHAR(2) PRIMARY KEY,
  booked_by VARCHAR(40) NULL
) ENGINE = InnoDB;

INSERT INTO demo_seats (seat) VALUES ('A1'), ('A2');
COMMIT;`}</code></pre>
        <p>
          A will book A1. B will check it twice in one transaction. In the
          simulation below, change B’s isolation level and choose how A ends
          the booking. Each run starts with a free seat.
        </p>
        <IsolationDemo />
      </>
    ),
  },
  {
    id: "read-uncommitted",
    title: "Read uncommitted and dirty reads",
    body: (
      <>
        <p>Run this in A. Leave the transaction open after the update.</p>
        <pre><code>{`-- A
START TRANSACTION;
UPDATE demo_seats SET booked_by = 'Asha'
WHERE seat = 'A1';`}</code></pre>
        <p>
          Now switch to B. Setting the isolation level here changes future
          transactions on this connection. A keeps its own setting.
        </p>
        <pre><code>{`-- B
SET SESSION TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
START TRANSACTION;
SELECT booked_by FROM demo_seats WHERE seat = 'A1';`}</code></pre>
        <p>
          B can already see Asha. Now suppose the payment fails. Run{" "}
          <code>ROLLBACK;</code> in A, repeat B’s query, then run{" "}
          <code>COMMIT;</code> in B. The name has disappeared.
        </p>
        <p>
          B read a change that A never committed. That’s a <strong>dirty
          read</strong>. If the cinema had sent a confirmation based on B’s
          first answer, rolling back the database wouldn’t recall the email.
        </p>
      </>
    ),
  },
  {
    id: "read-committed",
    title: "Read committed and changing answers",
    body: (
      <>
        <p>
          Repeat A’s transaction and update from above. While A is still
          deciding, run the following in B.
        </p>
        <pre><code>{`-- B
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
START TRANSACTION;
SELECT booked_by FROM demo_seats WHERE seat = 'A1';
-- NULL`}</code></pre>
        <p>
          This time B sees the last committed version of A1. Run{" "}
          <code>COMMIT;</code> in A, then finish B’s experiment.
        </p>
        <pre><code>{`-- B
SELECT booked_by FROM demo_seats WHERE seat = 'A1';
-- Asha
COMMIT;`}</code></pre>
        <p>
          Both answers were committed when B read them. But the same row
          changed between two reads inside B’s transaction. That’s a{" "}
          <strong>non-repeatable read</strong>. At this level each plain
          query gets a fresh snapshot of committed data.
        </p>
        <p>
          Why didn’t B have to wait for A? InnoDB can reconstruct an older
          version for an ordinary read. If B had tried to update A1 instead,
          it would have needed the exclusive lock that A was holding.
        </p>
      </>
    ),
  },
  {
    id: "repeatable-read",
    title: "Repeatable read and snapshots",
    body: (
      <>
        <p>
          Here’s my favourite test. Asha has A1 and A2 is free. In B,
          read <strong>only A1</strong>. We’ll leave A2 untouched for now.
        </p>
        <pre><code>{`-- B
SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;
START TRANSACTION;
SELECT booked_by FROM demo_seats WHERE seat = 'A1';`}</code></pre>
        <p>In A, book the other seat and commit.</p>
        <pre><code>{`-- A
START TRANSACTION;
UPDATE demo_seats SET booked_by = 'Ravi'
WHERE seat = 'A2';
COMMIT;`}</code></pre>
        <p>What will B see the very first time it asks about A2?</p>
        <pre><code>{`-- B
SELECT booked_by FROM demo_seats WHERE seat = 'A2';
-- NULL
COMMIT;

START TRANSACTION;
SELECT booked_by FROM demo_seats WHERE seat = 'A2';
-- Ravi
COMMIT;`}</code></pre>
        <p>
          B’s first consistent read established a snapshot for the transaction.
          That view covers A2 even though the first query only asked for A1.
          InnoDB can use older row versions without copying the whole database.
          B’s own writes would still be visible to B.
        </p>
        <p>
          This is InnoDB’s default isolation level. The timing matters.
          With an ordinary <code>START TRANSACTION</code>, the first consistent
          read establishes the snapshot. If B had waited until after A’s
          commit to run its first query, it would have seen Ravi immediately.
        </p>
      </>
    ),
  },
  {
    id: "phantoms",
    title: "When a new row appears",
    body: (
      <>
        <p>
          Now imagine the cinema opens an extra seat. In a fresh transaction
          at <code>READ COMMITTED</code>, B runs this query twice.
        </p>
        <pre><code>{`SELECT seat FROM demo_seats
WHERE seat BETWEEN 'A1' AND 'A9'
ORDER BY seat;`}</code></pre>
        <p>
          Between those reads, A inserts A3 and commits. B’s first list
          contains A1 and A2. Its second contains A1, A2 and A3. The new
          matching row is a <strong>phantom</strong>. Earlier a value changed
          in a row we already had. Here the set of rows changed.
        </p>
        <p>
          With InnoDB’s <code>REPEATABLE READ</code>, plain reads in B keep
          seeing the original list. A locking range read works differently.
          InnoDB can lock the indexed records and the gaps between them,
          preventing an insert into the protected range until B finishes.
        </p>
      </>
    ),
  },
  {
    id: "serializable",
    title: "Serializable and locking reads",
    body: (
      <>
        <p>
          At <code>SERIALIZABLE</code>, the outcome must be consistent with
          running the transactions one at a time. Work can still overlap.
          Try this in B and leave the transaction open.
        </p>
        <pre><code>{`-- B
SET SESSION TRANSACTION ISOLATION LEVEL SERIALIZABLE;
START TRANSACTION;
SELECT booked_by FROM demo_seats WHERE seat = 'A1';`}</code></pre>
        <p>
          Inside this explicit transaction, InnoDB treats the plain read
          like <code>SELECT ... FOR SHARE</code>. A shared lock lets another
          reader take a shared lock too. An update needs an exclusive lock.
          Try releasing the seat in A.
        </p>
        <pre><code>{`-- A
START TRANSACTION;
UPDATE demo_seats SET booked_by = NULL WHERE seat = 'A1';`}</code></pre>
        <p>
          A waits. Run <code>COMMIT;</code> in B to release its lock, then{" "}
          <code>COMMIT;</code> in A once the update finishes. A1 is free again.
          In the simulation at the top, the order was reversed. The writer
          arrived first, so the reader waited.
        </p>
      </>
    ),
  },
  {
    id: "book-once",
    title: "How to sell A1 only once",
    body: (
      <>
        <p>
          A green seat on a screen is a moment in time. Someone else can
          buy it while you’re deciding. For a single seat we can check
          availability and claim it in the same statement.
        </p>
        <pre><code>{`START TRANSACTION;
UPDATE demo_seats SET booked_by = 'Maya'
WHERE seat = 'A1' AND booked_by IS NULL;
SELECT ROW_COUNT() AS seats_claimed;`}</code></pre>
        <p>
          If the result is 1, commit and only confirm the booking after the
          commit succeeds. If it’s 0, roll back and refresh the seating chart.
          When two buyers race, the second update waits for the first writer
          and checks the condition again once it can proceed.
        </p>
        <p>
          For a decision involving several rows, use{" "}
          <code>SELECT ... FOR UPDATE</code> inside a transaction to lock
          the rows while you check them. Keep that work short. Never hold
          the locks while someone enters payment details.
        </p>
      </>
    ),
  },
  {
    id: "deadlocks",
    title: "When both transactions are waiting",
    body: (
      <>
        <p>
          One transaction waiting for another is normal. A deadlock needs a
          cycle. Imagine two buyers each want both seats. A locks A1 first.
          B locks A2 first. Now each asks for the seat the other holds.
        </p>
        <figure>
          <BlogImage src={blogImage("transactions-part-2", "deadlock.png")}
            width={1200} height={540} className="h-auto w-full" unoptimized
            alt="A holds A1 and waits for A2. B holds A2 and waits for A1." />
          <figcaption>Neither buyer can finish while the other keeps their lock.</figcaption>
        </figure>
        <p>
          To reproduce it, finish any open transactions. Run these lines
          in order, switching connections at each comment. The locking reads
          work even if a seat already has a name.
        </p>
        <pre><code>{`-- A
START TRANSACTION;
SELECT * FROM demo_seats WHERE seat = 'A1' FOR UPDATE;

-- B
START TRANSACTION;
SELECT * FROM demo_seats WHERE seat = 'A2' FOR UPDATE;

-- A waits here. Switch to B.
SELECT * FROM demo_seats WHERE seat = 'A2' FOR UPDATE;

-- B completes the cycle.
SELECT * FROM demo_seats WHERE seat = 'A1' FOR UPDATE;`}</code></pre>
        <p>
          With deadlock detection enabled, InnoDB chooses a transaction to
          roll back. One session gets error 1213 and the other can proceed.
          Run <code>ROLLBACK;</code> in both windows to finish the exercise.
          Close the practice connections to discard the session settings.
        </p>
        <p>
          In the booking app, take locks in a consistent order. If both
          buyers ask for A1 before A2, the second waits at A1 without
          holding A2. The first can finish. If a deadlock still occurs,
          retry the entire rolled-back transaction with a bounded retry
          count, including the availability checks.
        </p>
        <p>
          So should A1 be green on your friend’s screen? It can be, even
          after you tap Book. The important question is what happens when
          your friend taps it too. Only one buyer should get a confirmed seat.
        </p>
        <p>
          Further reading in the MySQL manual covers{" "}
          <a href="https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html">isolation levels</a>,{" "}
          <a href="https://dev.mysql.com/doc/refman/8.4/en/innodb-consistent-read.html">consistent reads</a> and{" "}
          <a href="https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks-handling.html">deadlock handling</a>.
        </p>
      </>
    ),
  },
];
