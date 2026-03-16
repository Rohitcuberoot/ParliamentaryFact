import React from 'react';
import { descleamerFakeData } from 'components/data';
import PrivacyPolicyContainer from 'containers/PrivacyPolicyContainer';

export default function Disclaimer() {
  return (
    <PrivacyPolicyContainer
      data={descleamerFakeData}
      heading={'Disclaimer'}
      highlightSectionHeadings={false}
      contentTextSx={{ color: '#353434', fontSize: '14px' }}
    />
  );
}
