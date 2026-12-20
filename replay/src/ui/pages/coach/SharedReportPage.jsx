import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import Link from '../../components/Link.jsx';
import { C, Page, Report, heroName } from '../ReportPage.jsx';
import { getReport } from '../../../lib/coach/api.js';
import { useTitle } from '../../hooks/index.js';

const SharedReportPage = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  useTitle(data ? `${heroName(data.report.player.hero)} coach report` : 'Coach report');
  useEffect(() => { getReport(id).then(setData).catch((e) => setError(e.message)); }, [id]);
  return (
    <Page>
      <p><Link to="/">Load your own match</Link> · <Link to="/progress">My progress</Link></p>
      <h1>Coach report</h1>
      {error && <p style={{ color: C.ember }}>{error}</p>}
      {data && (
        <>
          <p className="muted">Shared by {data.username} · saved {new Date(data.created * 1000).toLocaleDateString()}</p>
          <Report report={data.report} />
        </>
      )}
    </Page>
  );
};

export default SharedReportPage;
