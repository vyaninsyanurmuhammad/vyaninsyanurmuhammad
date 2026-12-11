type JsonLdProps = {
  data: Record<string, unknown>;
};

// "<" is escaped so a value can never close the script element early.
const JsonLd = ({ data }: JsonLdProps) => (
  <script
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replaceAll("<", "\\u003c"),
    }}
    type="application/ld+json"
  />
);

export default JsonLd;
