import ConfettiAnimation from "./confetti-animation";
import { preconnect } from "react-dom";

const TABNEWS_CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1";

async function getPublishedContentsCount() {
  const response = await fetch(TABNEWS_CONTENTS_URL, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(
      `Não foi possível carregar os conteúdos do TabNews: ${response.status}`,
    );
  }

  const totalRows = Number.parseInt(
    response.headers.get("x-pagination-total-rows"),
    10,
  );

  if (!Number.isFinite(totalRows)) {
    throw new Error("A API do TabNews não retornou o total de conteúdos.");
  }

  return totalRows;
}

export default async function Home() {
  preconnect("https://www.tabnews.com.br");
  const publishedContentsCount = await getPublishedContentsCount();

  return (
    <main>
      <ConfettiAnimation />
      <section className="construction-card" aria-labelledby="page-title">
        <p className="eyebrow">TabNews</p>
        <h1 id="page-title">Página indisponível</h1>
        <p className="description">
          Estamos nesse exato momento recontruindo o Tabnews, um lugar na
          internet para quem traabalha com tecnologia e precisa consumir
          conteudos com valor concreto.
        </p>
        <p className="contents-count">
          <strong>{publishedContentsCount.toLocaleString("pt-BR")}</strong>{" "}
          conteúdos publicados no TabNews
        </p>
        <a
          className="official-link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noreferrer"
        >
          Visitar o site oficial
        </a>
      </section>
    </main>
  );
}
