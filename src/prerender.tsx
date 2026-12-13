import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import Sections from "./Sections";
import { Footer } from "./components/layout/Footer";

export function render() {
  return renderToString(
    <StaticRouter location="/">
      <App sections={<Sections />} footer={<Footer />} />
    </StaticRouter>,
  );
}
