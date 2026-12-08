import { useUiTranslation } from '../../../../i18n/useUiTranslation';
import React from 'react';
import StyledWrapper from './StyledWrapper';

const ResponseTrailers = ({ trailers }) => {
  const uiText = useUiTranslation();
  const trailersArray = Array.isArray(trailers) ? trailers : [];

  return (
    <StyledWrapper className="pb-4 w-full">
      <table>
        <thead>
          <tr>
            <td>{uiText('Name')}</td>
            <td>{uiText('Value')}</td>
          </tr>
        </thead>
        <tbody>
          {trailersArray && trailersArray.length ? (
            trailersArray.map((trailer, index) => (
              <tr key={index}>
                <td className="key">{trailer.name}</td>
                <td className="value">{trailer.value}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2" className="text-center py-4 empty-message">
                No trailers received
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </StyledWrapper>
  );
};

export default ResponseTrailers;
