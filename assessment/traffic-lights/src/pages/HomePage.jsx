import { Link } from "react-router";

function HomePage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body items-center gap-4 text-center">
        <h1 className="text-3xl font-bold">Залікова робота: Світлофор F1</h1>
        <p className="max-w-xl text-base-content/70">
          Переглядайте світлофор і спільну статистику без входу. Керування
          доступне після входу, а стан зберігається під час переходу між
          сторінками.
        </p>
        <div className="card-actions justify-center">
          <Link to="/traffic-light" className="btn btn-primary">
            Відкрити світлофор
          </Link>
          <Link to="/stats" className="btn btn-outline">
            Переглянути статистику
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
