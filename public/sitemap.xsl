<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
                xmlns:html="http://www.w3.org/TR/REC-html40"
                xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <title>Sitemap XML</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <style type="text/css">
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
            color: #333;
            max-width: 1080px;
            margin: 0 auto;
            padding: 2rem;
          }
          table {
            border-collapse: collapse;
            width: 100%;
            margin-top: 1rem;
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
            border-radius: 8px;
            overflow: hidden;
          }
          th, td {
            text-align: left;
            padding: 12px 16px;
            border-bottom: 1px solid #e2e8f0;
          }
          th {
            background-color: #f8fafc;
            font-weight: 600;
            color: #475569;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          tr:hover {
            background-color: #f1f5f9;
          }
          a {
            color: #2563eb;
            text-decoration: none;
            word-break: break-all;
          }
          a:hover {
            text-decoration: underline;
          }
          .header {
            margin-bottom: 2rem;
            background-color: #f8fafc;
            padding: 1.5rem;
            border-radius: 8px;
            border: 1px solid #e2e8f0;
          }
          .header h1 {
            font-size: 24px;
            margin-bottom: 8px;
            margin-top: 0;
            color: #0f172a;
          }
          .header p {
            color: #64748b;
            margin-bottom: 0;
          }
          .badge {
            display: inline-flex;
            align-items: center;
            border-radius: 9999px;
            background-color: #e2e8f0;
            padding: 2px 8px;
            font-size: 12px;
            font-weight: 500;
            color: #475569;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Sitemap do Dicionário Angolano</h1>
          <p>Este sitemap ajuda os motores de busca a descobrir o conteúdo do nosso site de forma eficiente.</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>URL</th>
              <th>Última Modificação</th>
              <th>Frequência</th>
              <th>Prioridade</th>
            </tr>
          </thead>
          <tbody>
            <xsl:for-each select="sitemap:urlset/sitemap:url">
              <tr>
                <td>
                  <xsl:variable name="itemURL">
                    <xsl:value-of select="sitemap:loc"/>
                  </xsl:variable>
                  <a href="{$itemURL}">
                    <xsl:value-of select="sitemap:loc"/>
                  </a>
                </td>
                <td>
                  <xsl:value-of select="substring(sitemap:lastmod,1,10)"/>
                </td>
                <td>
                  <span class="badge"><xsl:value-of select="sitemap:changefreq"/></span>
                </td>
                <td>
                  <xsl:value-of select="sitemap:priority"/>
                </td>
              </tr>
            </xsl:for-each>
          </tbody>
        </table>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
