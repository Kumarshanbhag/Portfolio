// Four ways to lay out a list of titled items (principles, services). Themes pick one through sections.ts.
import { pad } from "./Head";

type Item = { title: string; text: string };

const CardGrid = ({ items }: { items: Item[] }) => (
  <div className="principles">
    {items.map((x, i) => (
      <article key={i} className="card rv">
        <div className="card-b">
          <span className="num">{pad(i + 1)}</span>
          <h4>{x.title}</h4>
          <p className="card-t">{x.text}</p>
        </div>
      </article>
    ))}
  </div>
);

const RowsList = ({ items }: { items: Item[] }) => (
  <ol className="rows">
    {items.map((x, i) => (
      <li key={i} className="rv">
        <span className="num">{pad(i + 1)}</span>
        <h4>{x.title}</h4>
        <p>{x.text}</p>
      </li>
    ))}
  </ol>
);

const BigList = ({ items }: { items: Item[] }) => (
  <ol className="bigl">
    {items.map((x, i) => (
      <li key={i} className="rv">
        <span>{pad(i + 1)}</span>
        <div>
          <h4>{x.title}</h4>
          <p>{x.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

const CapGrid = ({ items }: { items: Item[] }) => (
  <div className="caps">
    {items.map((x, i) => (
      <article key={i} className="cap rv">
        <span className="num">{pad(i + 1)}</span>
        <h4>{x.title}</h4>
        <p>{x.text}</p>
      </article>
    ))}
  </div>
);

export const BLOCKS = [CardGrid, RowsList, BigList, CapGrid];
