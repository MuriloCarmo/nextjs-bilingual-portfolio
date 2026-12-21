import Document, { Head, Html, Main, NextScript } from "next/document";

export default class PortfolioDocument extends Document {
  render() {
    const locale = this.props.__NEXT_DATA__.locale === "en" ? "en" : "pt-BR";

    return (
      <Html lang={locale}>
        <Head>
          <meta name="theme-color" content="#08111f" />
          <meta name="color-scheme" content="dark light" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
