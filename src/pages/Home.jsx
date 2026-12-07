import usePageTitle from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle('Home');
  return (
    <section className="page">
      <h1>Home</h1>
      <p>TODO: build this page from the design.</p>
    </section>
  );
}
