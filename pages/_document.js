import NextDocument, { Html, Head, Main, NextScript } from 'next/document'

export default class Document extends NextDocument {
  render() {
    return (
      <Html lang="en" data-theme="dark" style={{ colorScheme: 'dark' }}>
        <Head>
          <meta name="theme-color" content="#0b1626" />
        </Head>
        <body className="chakra-ui-dark">
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
