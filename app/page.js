const names = ["WILLIAM", "ALINE", "JOÃO", "HACHI", "FUSHI", "CAUVIN", "CINZENTO"];

export default function Home() {
  return (
    <main>
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  );
}
