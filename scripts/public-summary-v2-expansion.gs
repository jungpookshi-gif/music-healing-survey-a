// The deployment supplies the separately reviewed, frozen public snapshot.
function publicV2ExpandedResponse_(baselineResponse, approvedExpansion) {
  const body = JSON.parse(baselineResponse.getContent());
  if (body.ready === true) {
    body.expandedAt = approvedExpansion.expandedAt;
    const keys = ['purpose','frequency','ageOverview','genderOverview','cultureOverview','statusOverview','emotion'];
    for (const key of keys) {
      const panel = approvedExpansion.panels[key];
      body.panels[key] = panel ? {sample:30, rows:panel.rows.map(row =>
        key === 'emotion' ? {label:row.label,mean:row.mean} : {label:row.label,percent:row.percent}
      )} : null;
    }
  }
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
