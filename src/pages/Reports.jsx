import { PowerBIEmbed } from 'powerbi-client-react';
import { models } from 'powerbi-client';

export default function Reports() {
  return (
    <PowerBIEmbed
      embedConfig={{
        type: 'report',
        id: '<Report Id>',
        embedUrl: '<Embed Url>',
        accessToken: '<Access Token>',
        tokenType: models.TokenType.Embed,
        settings: {
          panes: { filters: { visible: false } },
        },
      }}
      cssClassName="h-screen"
      getEmbeddedComponent={(report) => {
        window.report = report;
      }}
    />
  );
}
<button
  onClick={() => window.open('https://app.powerbi.com/groups/me/reports/<ReportId>', '_blank')}
  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
>
  View Full Dashboard
</button>
