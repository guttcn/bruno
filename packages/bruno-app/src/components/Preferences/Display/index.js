import { useUiTranslation } from '../../../i18n/useUiTranslation';
import React from 'react';
import Font from './Font/index';
import Zoom from './Zoom/index';

const Display = ({ close }) => {
  const uiText = useUiTranslation();
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="section-header">{uiText('Display')}</div>
      <div className="flex flex-col mb-2 gap-10 w-full">
        <div className="w-fit flex flex-col gap-2">
          <Font close={close} />
        </div>
        <div className="w-full flex flex-col gap-2">
          <Zoom />
        </div>
      </div>
    </div>
  );
};

export default Display;
