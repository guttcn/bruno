import { useUiTranslation } from '../../../../../i18n/useUiTranslation';
import React, { useMemo, useCallback } from 'react';
import get from 'lodash/get';
import { IconCaretDown } from '@tabler/icons';
import MenuDropdown from 'ui/MenuDropdown';
import { useDispatch } from 'react-redux';
import { updateRequestAuthMode } from 'providers/ReduxStore/slices/collections';
import { humanizeRequestAuthMode } from 'utils/collections';
import StyledWrapper from '../../../Auth/AuthMode/StyledWrapper';

const GrpcAuthMode = ({ item, collection }) => {
  const uiText = useUiTranslation();
  const dispatch = useDispatch();
  const authMode = item.draft ? get(item, 'draft.request.auth.mode') : get(item, 'request.auth.mode');

  const onModeChange = useCallback((value) => {
    dispatch(
      updateRequestAuthMode({
        itemUid: item.uid,
        collectionUid: collection.uid,
        mode: value
      })
    );
  }, [dispatch, item.uid, collection.uid]);

  const menuItems = useMemo(() => [
    {
      id: 'basic',
      label: uiText('Basic Auth'),
      onClick: () => onModeChange('basic')
    },
    {
      id: 'bearer',
      label: uiText('Bearer Token'),
      onClick: () => onModeChange('bearer')
    },
    {
      id: 'apikey',
      label: uiText('API Key'),
      onClick: () => onModeChange('apikey')
    },
    {
      id: 'oauth2',
      label: 'OAuth 2.0',
      onClick: () => onModeChange('oauth2')
    },
    {
      id: 'wsse',
      label: uiText('WSSE Auth'),
      onClick: () => onModeChange('wsse')
    },
    {
      id: 'inherit',
      label: uiText('Inherit'),
      onClick: () => onModeChange('inherit')
    },
    {
      id: 'none',
      label: uiText('No Auth'),
      onClick: () => onModeChange('none')
    }
  ], [onModeChange, uiText]);

  return (
    <StyledWrapper>
      <div className="inline-flex items-center cursor-pointer auth-mode-selector" data-testid="auth-mode-selector">
        <MenuDropdown
          items={menuItems}
          placement="bottom-start"
          appendTo={() => document.body}
          hideOnReferenceClip={true}
          selectedItemId={authMode}
          showTickMark={true}
        >
          <div className="flex items-center justify-center auth-mode-label select-none" data-testid="auth-mode-label">
            {uiText(humanizeRequestAuthMode(authMode))} <IconCaretDown className="caret ml-1" size={14} strokeWidth={2} />
          </div>
        </MenuDropdown>
      </div>
    </StyledWrapper>
  );
};

export default GrpcAuthMode;
